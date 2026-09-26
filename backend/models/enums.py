from enum import Enum

class UserRole(str, Enum):
    FARMER = "farmer"
    MERCHANT = "merchant"
    ADMIN = "admin"
    LENDER = "lender"

    @classmethod
    def normalize(cls, role_str: str) -> "UserRole":
        val = (role_str or "").strip().lower()
        if val in ("farmer", "kisan"):
            return cls.FARMER
        if val in ("merchant", "vyapari", "retailer", "dealer"):
            return cls.MERCHANT
        if val in ("admin", "administrator"):
            return cls.ADMIN
        if val in ("lender", "nbfc", "bank"):
            return cls.LENDER
        raise ValueError(f"Invalid user role: {role_str}")


class AccountStatus(str, Enum):
    PENDING_KYC = "PENDING_KYC"
    ACTIVE = "ACTIVE"
    SUSPENDED = "SUSPENDED"
    REJECTED = "REJECTED"


class ApplicationStatus(str, Enum):
    DRAFT = "DRAFT"
    SUBMITTED = "SUBMITTED"
    UNDER_REVIEW = "UNDER_REVIEW"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
    CANCELLED = "CANCELLED"


class EligibleCategory(str, Enum):
    SEEDS = "SEEDS"
    FERTILIZERS = "FERTILIZERS"
    CROP_PROTECTION = "CROP_PROTECTION"
    FARM_EQUIPMENT = "FARM_EQUIPMENT"
    GENERAL_AGRI = "GENERAL_AGRI"


class OrderStatus(str, Enum):
    PENDING = "PENDING"
    MERCHANT_CONFIRMED = "MERCHANT_CONFIRMED"
    PROCESSING = "PROCESSING"
    DISPATCHED = "DISPATCHED"
    FULFILLED = "FULFILLED"
    CANCELLED = "CANCELLED"
    RETURNED = "RETURNED"
    REFUNDED = "REFUNDED"


class TransactionStatus(str, Enum):
    PENDING = "PENDING"
    SUCCESS = "SUCCESS"
    FAILED = "FAILED"
    CANCELLED = "CANCELLED"
    REFUNDED = "REFUNDED"

    @classmethod
    def from_raw(cls, raw: str) -> "TransactionStatus":
        val = (raw or "").strip().upper()
        if val in ("SUCCESSFUL", "SUCCESS", "COMPLETED"):
            return cls.SUCCESS
        if val in ("PENDING", "PROCESSING", "AWAITING"):
            return cls.PENDING
        if val in ("FAILED", "FAILURE"):
            return cls.FAILED
        if val in ("CANCELLED", "CANCELED"):
            return cls.CANCELLED
        if val in ("REFUNDED", "REVERSED"):
            return cls.REFUNDED
        return cls.SUCCESS


class TransactionType(str, Enum):
    CREDIT_PURCHASE = "CREDIT_PURCHASE"
    DIRECT_PAYMENT = "DIRECT_PAYMENT"
    REPAYMENT = "REPAYMENT"
    SETTLEMENT_PAYOUT = "SETTLEMENT_PAYOUT"


class SettlementStatus(str, Enum):
    PENDING = "PENDING"
    PROCESSING = "PROCESSING"
    SETTLED = "SETTLED"
    FAILED = "FAILED"
    EXCEPTION = "EXCEPTION"
