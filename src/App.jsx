import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/nav.jsx';
import Home from './pages/Home.jsx';
import DesignSystem from './pages/DesignSystem.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import AIStudio from './pages/AIStudio.jsx';
import VisualSearch from './pages/VisualSearch.jsx';
import TryOn from './pages/TryOn.jsx';
import Mood from './pages/Mood.jsx';
import Mission from './pages/Mission.jsx';
import Collab from './pages/Collab.jsx';
import Account from './pages/Account.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Admin from './pages/Admin.jsx';
import Observatory from './pages/Observatory.jsx';
import { Login, Register } from './pages/Auth.jsx';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
const NotFound = () => (
  <div className="container"><div className="empty" style={{ padding: '96px 0' }}>
    <span className="text-overline">404</span><h1 className="text-h2">Page not found</h1>
    <p className="muted">That page does not exist in this build.</p><Link to="/" className="btn btn-primary">Back to home</Link>
  </div></div>
);

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="design-system" element={<DesignSystem />} />
          <Route path="shop" element={<Shop />} />
          <Route path="product/:id" element={<Product />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="ai" element={<AIStudio />} />
          <Route path="visual-search" element={<VisualSearch />} />
          <Route path="try-on" element={<TryOn />} />
          <Route path="mood" element={<Mood />} />
          <Route path="mission" element={<Mission />} />
          <Route path="collab" element={<Collab />} />
          <Route path="account" element={<Account />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="admin/*" element={<Admin />} />
          <Route path="observatory" element={<Observatory />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
