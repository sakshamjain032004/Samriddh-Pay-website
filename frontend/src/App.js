import "@/App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import HowItWorks from "@/pages/HowItWorks";
import Solutions from "@/pages/Solutions";
import Market from "@/pages/Market";
import BusinessModel from "@/pages/BusinessModel";
import Roadmap from "@/pages/Roadmap";
import Impact from "@/pages/Impact";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

import LoginGateway from "@/pages/auth/LoginGateway";
import FarmerLogin from "@/pages/auth/FarmerLogin";
import MerchantLogin from "@/pages/auth/MerchantLogin";
import Register from "@/pages/auth/Register";
import ForgotPassword from "@/pages/auth/ForgotPassword";

import FarmerDashboard from "@/pages/dashboard/FarmerDashboard";
import MerchantDashboard from "@/pages/dashboard/MerchantDashboard";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/market" element={<Market />} />
          <Route path="/business-model" element={<BusinessModel />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/login" element={<LoginGateway />} />
          <Route path="/farmer/login" element={<FarmerLogin />} />
          <Route path="/merchant/login" element={<MerchantLogin />} />
          <Route path="/:role/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/farmer/dashboard" element={<ProtectedRoute role="farmer"><FarmerDashboard /></ProtectedRoute>} />
          <Route path="/merchant/dashboard" element={<ProtectedRoute role="merchant"><MerchantDashboard /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </AuthProvider>
  );
}

export default App;
