from backend.routes.auth import router as auth_router
from backend.routes.farmer import router as farmer_router
from backend.routes.merchant import router as merchant_router
from backend.routes.admin import router as admin_router
from backend.routes.public import router as public_router

__all__ = [
    "auth_router",
    "farmer_router",
    "merchant_router",
    "admin_router",
    "public_router"
]
