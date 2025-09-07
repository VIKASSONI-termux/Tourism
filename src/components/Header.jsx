import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkUser();
    
    // Listen for authentication state changes
    const handleAuthChange = () => {
      checkUser();
    };
    
    // Listen for custom auth events
    window.addEventListener('authStateChanged', handleAuthChange);
    
    // Also listen for storage changes (for cross-tab synchronization)
    const handleStorageChange = (e) => {
      if (e.key === 'user' || e.key === 'token') {
        checkUser();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('authStateChanged', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const checkUser = () => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userData && token) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        // Clear invalid data
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
      }
    } else {
      setUser(null);
    }
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    
    // Dispatch authentication event to notify other components
    window.dispatchEvent(new Event('authStateChanged'));
    
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <i className="fas fa-map-marked-alt me-2"></i>
            BASTAR Tourism
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={`nav-link ${isActive('/')}`} to="/">
                  <i className="fas fa-home me-1"></i>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isActive('/destinations')}`} to="/destinations">
                  <i className="fas fa-map me-1"></i>
                  Destinations
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isActive('/hotels')}`} to="/hotels">
                  <i className="fas fa-bed me-1"></i>
                  Hotels
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isActive('/about')}`} to="/about">
                  <i className="fas fa-info-circle me-1"></i>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${isActive('/contact')}`} to="/contact">
                  <i className="fas fa-envelope me-1"></i>
                  Contact
                </Link>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <form className="d-flex me-3" role="search">
                <input 
                  className="form-control me-2" 
                  type="search" 
                  placeholder="Search destinations..." 
                  aria-label="Search"
                  style={{minWidth: '200px'}}
                />
                <button className="btn btn-outline-light" type="submit">
                  <i className="fas fa-search"></i>
                </button>
              </form>
              
              <div className="navbar-nav">
                {user ? (
                  <div className="nav-item dropdown">
                    <a 
                      className="nav-link dropdown-toggle d-flex align-items-center" 
                      href="#" 
                      role="button" 
                      data-bs-toggle="dropdown" 
                      aria-expanded="false"
                    >
                      <i className="fas fa-user-circle me-2"></i>
                      <span className="d-none d-md-inline">{user.firstName}</span>
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li>
                        <div className="dropdown-item-text">
                          <small className="text-muted">Welcome,</small><br/>
                          <strong>{user.firstName} {user.lastName}</strong>
                          {user.role === 'admin' && (
                            <span className="badge bg-danger ms-2">Admin</span>
                          )}
                        </div>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      {user.role === 'admin' && (
                        <li>
                          <Link className="dropdown-item" to="/admin">
                            <i className="fas fa-cog me-2"></i>Admin Panel
                          </Link>
                        </li>
                      )}
                      <li>
                        <Link className="dropdown-item" to="/profile">
                          <i className="fas fa-user me-2"></i>Profile
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/my-bookings">
                          <i className="fas fa-calendar me-2"></i>My Bookings
                        </Link>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <button className="dropdown-item text-danger" onClick={handleLogout}>
                          <i className="fas fa-sign-out-alt me-2"></i>Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <>
                    <Link className={`nav-link ${isActive('/login')}`} to="/login">
                      <i className="fas fa-sign-in-alt me-1"></i>
                      Login
                    </Link>
                    <Link className={`nav-link ${isActive('/signup')}`} to="/signup">
                      <i className="fas fa-user-plus me-1"></i>
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
