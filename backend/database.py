import logging
import secrets
from typing import Dict, Any, List, Optional
from backend.config import MONGO_URL, DB_NAME

logger = logging.getLogger("samriddh.database")

class InMemoryCollection:
    """Lightweight async in-memory collection fallback for local testing & demos without MongoDB daemon."""
    def __init__(self, name: str):
        self.name = name
        self.docs = []

    async def insert_one(self, doc: dict):
        d = dict(doc)
        if "_id" not in d:
            d["_id"] = f"{self.name}_{len(self.docs)+1}_{secrets.token_hex(4)}"
        self.docs.append(d)
        class Result:
            inserted_id = d["_id"]
        return Result()

    async def insert_many(self, docs: list):
        ids = []
        for doc in docs:
            res = await self.insert_one(doc)
            ids.append(res.inserted_id)
        class Result:
            inserted_ids = ids
        return Result()

    async def find_one(self, query: dict = None):
        for d in self.docs:
            if query is None or self._matches(d, query):
                return dict(d)
        return None

    def find(self, query: dict = None):
        matched = []
        for d in self.docs:
            if query is None or self._matches(d, query):
                matched.append(dict(d))
        class Cursor:
            def __init__(self, items):
                self.items = items
            def sort(self, key, direction=-1):
                self.items.sort(key=lambda x: str(x.get(key, "")), reverse=(direction == -1))
                return self
            async def to_list(self, length: int = 1000):
                return self.items[:length]
        return Cursor(matched)

    async def count_documents(self, query: dict = None):
        if not query:
            return len(self.docs)
        return len([d for d in self.docs if self._matches(d, query)])

    async def update_one(self, query: dict, update: dict, upsert: bool = False):
        for i, d in enumerate(self.docs):
            if self._matches(d, query):
                if "$set" in update:
                    self.docs[i].update(update["$set"])
                return
        if upsert:
            new_doc = dict(query)
            if "$set" in update:
                new_doc.update(update["$set"])
            await self.insert_one(new_doc)

    async def delete_one(self, query: dict):
        for i, d in enumerate(self.docs):
            if self._matches(d, query):
                self.docs.pop(i)
                class Result:
                    deleted_count = 1
                return Result()
        class Result:
            deleted_count = 0
        return Result()

    async def create_index(self, *args, **kwargs):
        pass

    def _matches(self, doc: dict, query: dict) -> bool:
        if not query:
            return True
        for k, v in query.items():
            if k == "$or" and isinstance(v, list):
                if not any(self._matches(doc, q) for q in v):
                    return False
            elif isinstance(v, dict) and "$in" in v:
                doc_val = doc.get(k)
                if isinstance(doc_val, list):
                    if not any(item in v["$in"] for item in doc_val):
                        return False
                elif doc_val not in v["$in"]:
                    return False
            elif isinstance(v, dict) and "$gt" in v:
                if doc.get(k, 0) <= v["$gt"]:
                    return False
            elif doc.get(k) != v:
                return False
        return True


class MockDB:
    def __init__(self):
        self.collections: Dict[str, InMemoryCollection] = {}

    def __getattr__(self, name: str):
        if name not in self.collections:
            self.collections[name] = InMemoryCollection(name)
        return self.collections[name]

    def __getitem__(self, name: str):
        return self.__getattr__(name)


class ResilientCollectionProxy:
    def __init__(self, db_proxy: "ResilientDBProxy", name: str):
        self._db_proxy = db_proxy
        self.name = name

    async def insert_one(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.insert_one(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].insert_one(*args, **kwargs)

    async def insert_many(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.insert_many(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].insert_many(*args, **kwargs)

    async def find_one(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.find_one(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].find_one(*args, **kwargs)

    def find(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        if self._db_proxy._force_mock:
            return self._db_proxy._mock_db[self.name].find(*args, **kwargs)
        try:
            cursor = coll.find(*args, **kwargs)
            # Wrap cursor to fall back if to_list fails
            class SafeCursor:
                def __init__(proxy_self, orig_cursor, mock_coll):
                    proxy_self.orig = orig_cursor
                    proxy_self.mock_coll = mock_coll
                    proxy_self.sort_args = None
                def sort(proxy_self, key, direction=-1):
                    proxy_self.sort_args = (key, direction)
                    try:
                        proxy_self.orig = proxy_self.orig.sort(key, direction)
                    except Exception:
                        pass
                    return proxy_self
                async def to_list(proxy_self, length: int = 1000):
                    try:
                        return await proxy_self.orig.to_list(length)
                    except Exception as err:
                        self._db_proxy._handle_error(err)
                        c = proxy_self.mock_coll.find(*args, **kwargs)
                        if proxy_self.sort_args:
                            c.sort(*proxy_self.sort_args)
                        return await c.to_list(length)
            return SafeCursor(cursor, self._db_proxy._mock_db[self.name])
        except Exception as e:
            self._db_proxy._handle_error(e)
            return self._db_proxy._mock_db[self.name].find(*args, **kwargs)

    async def count_documents(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.count_documents(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].count_documents(*args, **kwargs)

    async def update_one(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.update_one(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].update_one(*args, **kwargs)

    async def delete_one(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.delete_one(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)
            return await self._db_proxy._mock_db[self.name].delete_one(*args, **kwargs)

    async def create_index(self, *args, **kwargs):
        coll = self._db_proxy._get_active_coll(self.name)
        try:
            return await coll.create_index(*args, **kwargs)
        except Exception as e:
            self._db_proxy._handle_error(e)


class ResilientDBProxy:
    def __init__(self):
        self._mock_db = MockDB()
        self._real_db = None
        self._force_mock = False
        try:
            from motor.motor_asyncio import AsyncIOMotorClient
            self._client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=800)
            self._real_db = self._client[DB_NAME]
        except Exception:
            self._force_mock = True

    def _handle_error(self, e: Exception):
        if not self._force_mock:
            logger.warning(f"MongoDB connection unavailable ({e}). Automatically switching to in-memory pilot database.")
            self._force_mock = True

    def _get_active_coll(self, name: str):
        if self._force_mock or self._real_db is None:
            return self._mock_db[name]
        return self._real_db[name]

    def __getattr__(self, name: str):
        return ResilientCollectionProxy(self, name)

    def __getitem__(self, name: str):
        return self.__getattr__(name)


db = ResilientDBProxy()
client = db._client if hasattr(db, "_client") else None
use_mongo = True


async def create_database_indexes():
    """Sets up indexes across all primary domain collections for high query performance."""
    try:
        await db.users.create_index([("mobile", 1), ("role", 1)])
        await db.users.create_index([("email", 1)])
        await db.farmer_profiles.create_index([("user_id", 1)])
        await db.merchant_profiles.create_index([("user_id", 1)])
        await db.credit_applications.create_index([("application_id", 1)], unique=True)
        await db.credit_applications.create_index([("farmer_id", 1), ("created_at", -1)])
        await db.credit_applications.create_index([("status", 1)])
        await db.credit_limits.create_index([("farmer_id", 1)], unique=True)
        await db.payment_transactions.create_index([("transaction_id", 1)], unique=True)
        await db.payment_transactions.create_index([("idempotency_key", 1)])
        await db.payment_transactions.create_index([("farmer_id", 1), ("created_at", -1)])
        await db.payment_transactions.create_index([("merchant_id", 1), ("created_at", -1)])
        await db.orders.create_index([("order_id", 1)], unique=True)
        await db.orders.create_index([("farmer_id", 1)])
        await db.orders.create_index([("merchant_id", 1)])
        await db.settlements.create_index([("settlement_id", 1)], unique=True)
        await db.settlements.create_index([("merchant_id", 1), ("created_at", -1)])
        await db.audit_logs.create_index([("event_id", 1)], unique=True)
        await db.audit_logs.create_index([("actor_user_id", 1), ("timestamp", -1)])
        await db.audit_logs.create_index([("action", 1)])
        await db.transactions.create_index([("farmer_id", 1), ("created_at", -1)])
        await db.transactions.create_index([("merchant_id", 1), ("created_at", -1)])
        logger.info("Database indexes ensured across domain collections.")
    except Exception as e:
        logger.warning(f"Note on index creation: {e}")
