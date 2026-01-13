// Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../../components/Navbar/Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Foydalanuvchi ma'lumotlarini o'qish
  useEffect(() => {
    const userData = localStorage.getItem("qarzUser");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Dropdownni tashqariga bosilganda yopish
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("qarzUser");
    setUser(null);
    setShowDropdown(false);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Mobile menyuni yopish
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-brand">
            <Link to="/" className="logo">
              <span className="logo-icon">💰</span>
              <span className="logo-text">Qarz Daftar</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-desktop">
            <div className="nav-links">
              {user ? (
                <>
                  <Link 
                    to="/" 
                    className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/debtors" 
                    className={`nav-link ${location.pathname === "/debtors" ? "active" : ""}`}
                  >
                    Qarzdorlar
                  </Link>
                  <Link 
                    to="/reports" 
                    className={`nav-link ${location.pathname === "/reports" ? "active" : ""}`}
                  >
                    Hisobotlar
                  </Link>
                  <Link 
                    to="/settings" 
                    className={`nav-link ${location.pathname === "/settings" ? "active" : ""}`}
                  >
                    Sozlamalar
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/" className="nav-link">Dashboard</Link>
                  <Link to="/login" className="nav-link">Kirish</Link>
                </>
              )}
            </div>

            {/* User Menu (Desktop) */}
            {user && (
              <div className="user-menu" ref={dropdownRef}>
                <button className="user-btn" onClick={toggleDropdown}>
                  <span className="user-avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="user-name">{user.name}</span>
                  <span className={`dropdown-arrow ${showDropdown ? "rotate" : ""}`}>
                    ▼
                  </span>
                </button>
                
                {showDropdown && (
                  <div className="dropdown-menu">
                    <div className="dropdown-header">
                      <strong>{user.name}</strong>
                      <small>{user.role === "admin" ? "Administrator" : "Foydalanuvchi"}</small>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link 
                      to="/profile" 
                      className="dropdown-item" 
                      onClick={() => setShowDropdown(false)}
                    >
                      <span className="item-icon">👤</span>
                      Profil
                    </Link>
                    {user.role === "admin" && (
                      <Link 
                        to="/admin" 
                        className="dropdown-item" 
                        onClick={() => setShowDropdown(false)}
                      >
                        <span className="item-icon">⚙️</span>
                        Admin panel
                      </Link>
                    )}
                    <button className="dropdown-item logout" onClick={handleLogout}>
                      <span className="item-icon">🚪</span>
                      Chiqish
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${mobileMenuOpen ? "active" : ""}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
        )}

        {/* Mobile Menu Content */}
        <div className={`mobile-menu ${mobileMenuOpen ? "active" : ""}`}>
          <div className="mobile-menu-header">
            {user ? (
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3>{user.name}</h3>
                  <p>{user.role === "admin" ? "Administrator" : "Foydalanuvchi"}</p>
                </div>
              </div>
            ) : (
              <div className="mobile-guest">
                <h3>Mehmon</h3>
                <p>Tizimga kiring</p>
              </div>
            )}
          </div>

          <div className="mobile-menu-links">
            <Link 
              to="/" 
              className={`mobile-link ${location.pathname === "/" ? "active" : ""}`}
              onClick={closeMobileMenu}
            >
              <span className="link-icon">📊</span>
              Dashboard
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/debtors" 
                  className={`mobile-link ${location.pathname === "/debtors" ? "active" : ""}`}
                  onClick={closeMobileMenu}
                >
                  <span className="link-icon">👥</span>
                  Qarzdorlar
                </Link>
                <Link 
                  to="/reports" 
                  className={`mobile-link ${location.pathname === "/reports" ? "active" : ""}`}
                  onClick={closeMobileMenu}
                >
                  <span className="link-icon">📈</span>
                  Hisobotlar
                </Link>
                <Link 
                  to="/settings" 
                  className={`mobile-link ${location.pathname === "/settings" ? "active" : ""}`}
                  onClick={closeMobileMenu}
                >
                  <span className="link-icon">⚙️</span>
                  Sozlamalar
                </Link>
                <Link 
                  to="/profile" 
                  className={`mobile-link ${location.pathname === "/profile" ? "active" : ""}`}
                  onClick={closeMobileMenu}
                >
                  <span className="link-icon">👤</span>
                  Profil
                </Link>
                {user.role === "admin" && (
                  <Link 
                    to="/admin" 
                    className="mobile-link"
                    onClick={closeMobileMenu}
                  >
                    <span className="link-icon">🔐</span>
                    Admin panel
                  </Link>
                )}
                <button 
                  className="mobile-link logout"
                  onClick={handleLogout}
                >
                  <span className="link-icon">🚪</span>
                  Chiqish
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="mobile-link"
                onClick={closeMobileMenu}
              >
                <span className="link-icon">🔑</span>
                Kirish
              </Link>
            )}
          </div>

          <div className="mobile-menu-footer">
            <p className="app-version">Qarz Daftar v1.0</p>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;