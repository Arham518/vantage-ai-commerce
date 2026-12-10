import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/nav.jsx';
import Home from './pages/Home.jsx';
import DesignSystem from './pages/DesignSystem.jsx';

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
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
