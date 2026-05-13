import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, BarChart2, LogOut } from 'lucide-react';
import ShoppingPage from './Pages/ShoppingPage';
import StatsPage from './Pages/StatsPage';
import Login from './components/Login/Login';
import './App.css';

function NavLink({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={`nav-link ${isActive ? 'active' : ''}`}>
      <Icon size={17} strokeWidth={2} />
      <span>{label}</span>
    </Link>
  );
}

function AppLayout({ usuario, onLogout }) {
  return (
    <>
      <nav className="main-nav">
        <div className="nav-inner">
          <NavLink to="/"      icon={ShoppingCart} label="Mi Lista" />
          <NavLink to="/stats" icon={BarChart2}    label="Gastos"   />
          <button className="nav-logout" onClick={onLogout} title="Cerrar sesión">
            <LogOut size={15} strokeWidth={2} />
            <span>{usuario}</span>
          </button>
        </div>
      </nav>

      <Routes>
        <Route path="/"      element={<ShoppingPage />} />
        <Route path="/stats" element={<StatsPage />}    />
      </Routes>
    </>
  );
}

function App() {
  const [usuario, setUsuario] = useState(
    () => sessionStorage.getItem('usuario') || null
  );

  const handleLogin  = (u) => setUsuario(u);
  const handleLogout = () => {
    sessionStorage.removeItem('usuario');
    setUsuario(null);
  };

  if (!usuario) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <AppLayout usuario={usuario} onLogout={handleLogout} />
    </Router>
  );
}

export default App;