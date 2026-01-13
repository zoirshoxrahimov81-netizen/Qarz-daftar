import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./components/Login/Login";
import Dashboard from "./components/Dashboards/Dashboard";

import Admin from "./components/Admin";
import Debtors from "./components/Debtors";
import Reports from "./components/Reports";
import Profile from "./components/Profile";
import Settings from "./components/Settings";

// Loading Screen
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="loading-spinner"></div>
    <p>Yuklanmoqda...</p>
  </div>
);

// Private Route
const PrivateRoute = ({ children, isAuthenticated, requiredRole = null }) => {
  const user = JSON.parse(localStorage.getItem("qarzUser") || "{}");

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
};

// Public Route
const PublicRoute = ({ children, isAuthenticated }) => {
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem("qarzUser");
        if (storedUser) {
          const userData = JSON.parse(storedUser);

          if (userData.tokenExpiry && new Date(userData.tokenExpiry) < new Date()) {
            handleLogout();
            return;
          }

          setUser(userData);
          setIsAuth(true);
        }
      } catch (err) {
        localStorage.removeItem("qarzUser");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
    const interval = setInterval(checkAuth, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (userData) => {
    const tokenExpiry = new Date();
    tokenExpiry.setHours(tokenExpiry.getHours() + 24);

    const userWithToken = {
      ...userData,
      token: "auth-token-" + Date.now(),
      tokenExpiry: tokenExpiry.toISOString(),
    };

    localStorage.setItem("qarzUser", JSON.stringify(userWithToken));
    setUser(userWithToken);
    setIsAuth(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("qarzUser");
    setUser(null);
    setIsAuth(false);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route
          path="/login"
          element={
            <PublicRoute isAuthenticated={isAuth}>
              <Login onLogin={handleLogin} />
            </PublicRoute>
          }
        />

        {/* Private */}
        <Route
          path="/"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/debtors"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Debtors />
            </PrivateRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Reports />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Profile user={user} />
            </PrivateRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <PrivateRoute isAuthenticated={isAuth}>
              <Settings />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <PrivateRoute isAuthenticated={isAuth} requiredRole="admin">
              <Admin />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
