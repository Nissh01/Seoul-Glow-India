import { Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useCart } from "./context/CartContext";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import CartPage from "./components/cart/CartPage";
import Toast from "./components/ui/Toast";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CollectionPage from "./pages/CollectionPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AccountPage from "./pages/AccountPage";
import ProductPage from "./pages/ProductPage";
import "./styles/app.css";

function AppContent() {
  const { toast: cartToast, clearToast: clearCartToast } = useCart();
  const { toast: authToast, clearToast: clearAuthToast } = useAuth();

  const toastMessage = cartToast || authToast;

  function handleToastClose() {
    if (cartToast) clearCartToast();
    if (authToast) clearAuthToast();
  }

  return (
    <>
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/collections/:handle" element={<CollectionPage />} />
          <Route path="/products/:handle" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
      <Toast message={toastMessage} onClose={handleToastClose} />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <AppContent />
    </div>
  );
}

export default App;
