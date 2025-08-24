import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await userAPI.getByEmail(formData.email);
      
      if (response.data && response.data.password === formData.password) {
        localStorage.setItem('user', JSON.stringify(response.data));
        alert(`Welcome back, ${response.data.name}!`);
        
        if (response.data.role === 'STUDENT') {
          navigate('/student-dashboard');
        } else if (response.data.role === 'RECRUITER') {
          navigate('/recruiter-dashboard');
        } else if (response.data.role === 'ADMIN') {
          navigate('/admin-dashboard');
        }
        
        window.location.reload();
      } else {
        alert('Invalid email or password');
      }
    } catch (error) {
      alert('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-bg">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-6 col-lg-5">
            <div className="glass-card">
              <div className="avatar-icon mb-3">
                <i className="fas fa-sign-in-alt"></i>
              </div>
              <div className="text-center mb-4">
                <h2 className="fw-bold mb-1">Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">
                    <i className="fas fa-envelope me-2"></i>
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-modern"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">
                    <i className="fas fa-lock me-2"></i>
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-modern"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                    placeholder="Enter your password"
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-modern w-100"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-in-alt me-2"></i>
                      Sign In
                    </>
                  )}
                </button>
              </form>
              
              <div className="text-center mt-4">
                <p className="text-muted mb-0">
                  Don't have an account? 
                  <a href="/register" className="text-decoration-none ms-1">
                    <strong>Sign up here</strong>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;