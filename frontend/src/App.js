import "@/App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import HowItWorks from "@/pages/HowItWorks";
import Solutions from "@/pages/Solutions";
import Market from "@/pages/Market";
import BusinessModel from "@/pages/BusinessModel";
import FuturePlan from "@/pages/FuturePlan";
import Impact from "@/pages/Impact";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Investors from "@/pages/Investors";
import PitchDeck from "@/pages/PitchDeck";

import LoginGateway from "@/pages/auth/LoginGateway";
import FarmerLogin from "@/pages/auth/FarmerLogin";
import MerchantLogin from "@/pages/auth/MerchantLogin";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";

import FarmerDashboard from "@/pages/dashboard/FarmerDashboard";
import MerchantDashboard from "@/pages/dashboard/MerchantDashboard";

import FarmerLand from "@/pages/farmer/FarmerLand";
import FarmerCrops from "@/pages/farmer/FarmerCrops";
import FarmerNeeds from "@/pages/farmer/FarmerNeeds";
import FarmerEligibility from "@/pages/farmer/FarmerEligibility";
import FarmerApplications from "@/pages/farmer/FarmerApplications";
import FarmerKYC from "@/pages/farmer/FarmerKYC";
import FarmerNotifications from "@/pages/farmer/FarmerNotifications";

import EligibilityCheck from "@/pages/credit/EligibilityCheck";
import LoanDiscovery from "@/pages/loans/LoanDiscovery";
import LoanDetails from "@/pages/loans/LoanDetails";
import LoanApplication from "@/pages/application/LoanApplication";
import SoilTest from "@/pages/SoilTest";

import MerchantProfile from "@/pages/merchant/MerchantProfile";
import MerchantShop from "@/pages/merchant/MerchantShop";
import MerchantKYC from "@/pages/merchant/MerchantKYC";
import MerchantProducts from "@/pages/merchant/MerchantProducts";
import MerchantInventory from "@/pages/merchant/MerchantInventory";
import MerchantRequests from "@/pages/merchant/MerchantRequests";
import MerchantRequestDetail from "@/pages/merchant/MerchantRequestDetail";
import MerchantSettlements from "@/pages/merchant/MerchantSettlements";
import MerchantNotifications from "@/pages/merchant/MerchantNotifications";

import VoiceAssistant from "@/components/VoiceAssistant";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <VoiceAssistant />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/market" element={<Market />} />
            <Route path="/business-model" element={<BusinessModel />} />
            <Route path="/future-plan" element={<FuturePlan />} />
            <Route path="/roadmap" element={<FuturePlan />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/investors" element={<Investors />} />
            <Route path="/pitch-deck" element={<PitchDeck />} />

            <Route path="/login" element={<LoginGateway />} />
            <Route path="/farmer/login" element={<FarmerLogin />} />
            <Route path="/merchant/login" element={<MerchantLogin />} />
            <Route path="/:role/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* New Digital Credit Routes */}
            <Route path="/check-eligibility" element={<EligibilityCheck />} />
            <Route path="/loan-options" element={<LoanDiscovery />} />
            <Route path="/loan/:id" element={<LoanDetails />} />
            <Route path="/apply" element={<LoanApplication />} />
            <Route path="/soil-test" element={<SoilTest />} />

            {/* Farmer 2.0 Protected Routes */}
            <Route path="/farmer/dashboard" element={<ProtectedRoute role="farmer"><FarmerDashboard /></ProtectedRoute>} />
            <Route path="/farmer/land" element={<ProtectedRoute role="farmer"><FarmerLand /></ProtectedRoute>} />
            <Route path="/farmer/crops" element={<ProtectedRoute role="farmer"><FarmerCrops /></ProtectedRoute>} />
            <Route path="/farmer/farm-needs" element={<ProtectedRoute role="farmer"><FarmerNeeds /></ProtectedRoute>} />
            <Route path="/farmer/eligibility" element={<ProtectedRoute role="farmer"><FarmerEligibility /></ProtectedRoute>} />
            <Route path="/farmer/applications" element={<ProtectedRoute role="farmer"><FarmerApplications /></ProtectedRoute>} />
            <Route path="/farmer/kyc" element={<ProtectedRoute role="farmer"><FarmerKYC /></ProtectedRoute>} />
            <Route path="/farmer/notifications" element={<ProtectedRoute role="farmer"><FarmerNotifications /></ProtectedRoute>} />

            {/* Merchant 2.0 Protected Routes */}
            <Route path="/merchant/dashboard" element={<ProtectedRoute role="merchant"><MerchantDashboard /></ProtectedRoute>} />
            <Route path="/merchant/profile" element={<ProtectedRoute role="merchant"><MerchantProfile /></ProtectedRoute>} />
            <Route path="/merchant/shop" element={<ProtectedRoute role="merchant"><MerchantShop /></ProtectedRoute>} />
            <Route path="/merchant/kyc" element={<ProtectedRoute role="merchant"><MerchantKYC /></ProtectedRoute>} />
            <Route path="/merchant/products" element={<ProtectedRoute role="merchant"><MerchantProducts /></ProtectedRoute>} />
            <Route path="/merchant/inventory" element={<ProtectedRoute role="merchant"><MerchantInventory /></ProtectedRoute>} />
            <Route path="/merchant/requests" element={<ProtectedRoute role="merchant"><MerchantRequests /></ProtectedRoute>} />
            <Route path="/merchant/requests/:id" element={<ProtectedRoute role="merchant"><MerchantRequestDetail /></ProtectedRoute>} />
            <Route path="/merchant/settlements" element={<ProtectedRoute role="merchant"><MerchantSettlements /></ProtectedRoute>} />
            <Route path="/merchant/notifications" element={<ProtectedRoute role="merchant"><MerchantNotifications /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" richColors />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
