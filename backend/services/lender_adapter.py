from abc import ABC, abstractmethod
from typing import Dict, Any, Optional
from datetime import datetime, timezone

class BaseLenderAdapter(ABC):
    """
    Abstract interface for Regulated Entity (Bank/NBFC) integrations.
    Keeps core Samriddh Pay business logic completely decoupled from specific lender APIs.
    """

    @abstractmethod
    async def evaluate_indicative_eligibility(self, farmer_profile: dict) -> dict:
        """Evaluates indicative agricultural borrowing capacity based on landholding and crop cycle."""
        pass

    @abstractmethod
    async def submit_application(self, application_data: dict) -> dict:
        """Transmits verified loan application package to the underwriting queue of the partner lender."""
        pass

    @abstractmethod
    async def fetch_application_status(self, partner_reference: str) -> dict:
        """Retrieves real-time underwriting status from the lender's loan origination system."""
        pass

    @abstractmethod
    async def get_repayment_schedule(self, loan_account_number: str) -> dict:
        """Retrieves installment schedules, principal/interest split, and overdue penalties."""
        pass


class MockPilotLenderAdapter(BaseLenderAdapter):
    """
    In-house simulation adapter for the UP StartInUP pilot stage.
    Explicitly labeled as an internal simulation adapter — NO live external bank connection.
    """

    async def evaluate_indicative_eligibility(self, farmer_profile: dict) -> dict:
        land_acres = float(farmer_profile.get("landholding_area", 2.5) or 2.5)
        # Standard indicative formula: ~₹50,000 per verified arable acre for input credit
        calculated_limit = min(500000.0, max(25000.0, land_acres * 50000.0))
        return {
            "adapter": "MockPilotLenderAdapter",
            "is_simulation": True,
            "indicative_limit": calculated_limit,
            "interest_rate_range": "8.5% - 10.5%",
            "recommended_tenure_months": 12,
            "disclaimer": "Pilot simulation estimation. Final credit approval is subject to partner lender policy."
        }

    async def submit_application(self, application_data: dict) -> dict:
        return {
            "adapter": "MockPilotLenderAdapter",
            "is_simulation": True,
            "partner_reference": f"PILOT-NBFC-REF-{datetime.now(timezone.utc).strftime('%Y%m%d%H%M')}",
            "status": "QUEUED_FOR_EVALUATION",
            "message": "Application received by pilot adapter queue."
        }

    async def fetch_application_status(self, partner_reference: str) -> dict:
        return {
            "adapter": "MockPilotLenderAdapter",
            "partner_reference": partner_reference,
            "status": "UNDER_REVIEW",
            "estimated_tat_hours": 24
        }

    async def get_repayment_schedule(self, loan_account_number: str) -> dict:
        return {
            "adapter": "MockPilotLenderAdapter",
            "loan_account_number": loan_account_number,
            "installments": [
                {"installment_no": 1, "due_date": "2026-10-15", "amount": 8450, "status": "PENDING"},
                {"installment_no": 2, "due_date": "2026-11-15", "amount": 8450, "status": "PENDING"}
            ]
        }
