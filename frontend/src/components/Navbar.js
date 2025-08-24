import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {
  const [user, setUser] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
  }, [location]);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    // Simulate loading time
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Clear user data
    localStorage.removeItem('user');
    setUser(null);
    setIsLoggingOut(false);

    // Show toast notification
    setShowToast(true);

    // Hide toast after 2.5 seconds
    setTimeout(() => setShowToast(false), 2500);

    // Navigate to home
    navigate('/');
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">ZIDIO Connect</Link>
          <div className="navbar-nav ms-auto">
            {user ? (
              <>
                <span className="navbar-text me-3 text-white">
                  Welcome, <strong>{user.name}</strong> ({user.role})
                </span>
                <button 
                  className={`btn ${isLoggingOut ? 'btn-secondary' : 'btn-outline-light'} btn-sm`}
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Logging out...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-out-alt me-1"></i>
                      Logout
                    </>
                  )}
                </button>
              </>
            ) : (
              <>
                <Link className="nav-link" to="/login">Login</Link>
                <Link className="nav-link" to="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Toast Notification */}
      {showToast && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1050 }}>
          <div className="toast show" role="alert" style={{ minWidth: 250 }}>
            <div className="toast-header bg-success text-white">
              <strong className="me-auto">Success!</strong>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={() => setShowToast(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="toast-body">
              <i className="fas fa-check-circle text-success me-2"></i>
              Successfully logged out! 👋
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;