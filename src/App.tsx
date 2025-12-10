import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Header from "./common/Header";
import HomePage from "./pages/HomePage";
import ClassesPage from "./pages/ClassesPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import Step1Personal from "./registration/Step1Personal";
import Step2Address from "./registration/Step2Address";
import Step3Contact from "./registration/Step3Contact";
import Step4Summary from "./registration/Step4Summary";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/register/step-1" element={<Step1Personal />} />
        <Route path="/register/step-2" element={<Step2Address />} />
        <Route path="/register/step-3" element={<Step3Contact />} />
        <Route path="/register/step-4" element={<Step4Summary />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
