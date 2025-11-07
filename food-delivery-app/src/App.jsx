import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import CustomerAuthPage from "./pages/CustomerAuthPage";
import CustomerDashboard from "./pages/CustomerDashboard";
import ShopDetails from "./pages/ShopDetails";
import { CartProvider } from "./context/CartContext"; // ✅ fixed import

/**
 * LayoutWrapper hides Navbar/Footer (if added later)
 * for specific pages like '/auth'
 */
function LayoutWrapper({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/auth";

  return (
    <>
      <div style={{ padding: hideLayout ? 0 : 20, minHeight: "100vh" }}>
        {children}
      </div>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <LayoutWrapper>
          <Routes>
            {/* Default route → Welcome Page */}
            <Route path="/" element={<WelcomePage />} />

            {/* Customer Auth Page (Login / Signup) */}
            <Route path="/auth" element={<CustomerAuthPage />} />

            {/* Dashboard & Shop */}
            <Route path="/customer-dashboard" element={<CustomerDashboard />} />
            <Route path="/shop/:id" element={<ShopDetails />} />
          </Routes>
        </LayoutWrapper>
      </BrowserRouter>
    </CartProvider>
  );
}
