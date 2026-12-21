
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import AIStylist from "./pages/AIStylish";
import TryOn from "./pages/TryOn";
import Stores from "./pages/Stores";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import Admin from "./pages/Admin";

function AppContent() {
  const location = useLocation();

  const hideFooter = ["/login", "/signup", "/admin"].includes(location.pathname);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/ai-stylist" element={<AIStylist />} />
        <Route path="/try-on" element={<TryOn />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
