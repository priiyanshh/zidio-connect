import React from 'react';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css'; // For icons
import '../styles/custom.css'; // Or wherever your CSS is

function Home() {
  return (
    <div className="home-bg">
      <div className="container py-5">
        {/* Hero Section */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-10">
            <div className="glass-hero mb-4">
              <h1 className="display-3 fw-bold mb-3" style={{color: "#222"}}>
                <span style={{background: "linear-gradient(90deg, #667eea 0%, #23a6d5 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>ZIDIO Connect</span>
              </h1>
              <p className="lead text-dark mb-4" style={{fontSize: "1.3rem"}}>
                Your gateway to <b>internships</b> and <b>job opportunities</b> — for students, recruiters, and admins.
              </p>
              <div className="d-flex justify-content-center mb-2">
                <Link to="/register" className="hero-btn">
                  <i className="fas fa-rocket me-2"></i>
                  Get Started
                </Link>
                <Link to="/login" className="hero-btn" style={{background: "linear-gradient(90deg, #23a6d5 0%, #667eea 100%)"}}>
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="glass-feature h-100 text-center">
              <div className="mb-3">
                <i className="fas fa-user-graduate fa-3x text-primary"></i>
              </div>
              <h4 className="fw-bold mb-2">For Students</h4>
              <p className="text-muted">
                Find internships and jobs that match your skills and interests.
              </p>
              <div className="mt-2">
                <span className="badge bg-primary">Profile</span>
                <span className="badge bg-success ms-1">Job Search</span>
                <span className="badge bg-info ms-1">Apply</span>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="glass-feature h-100 text-center">
              <div className="mb-3">
                <i className="fas fa-building fa-3x text-success"></i>
              </div>
              <h4 className="fw-bold mb-2">For Recruiters</h4>
              <p className="text-muted">
                Post job openings and find talented candidates for your organization.
              </p>
              <div className="mt-2">
                <span className="badge bg-primary">Post Jobs</span>
                <span className="badge bg-success ms-1">View Applications</span>
                <span className="badge bg-warning ms-1">Shortlist</span>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="glass-feature h-100 text-center">
              <div className="mb-3">
                <i className="fas fa-shield-alt fa-3x text-warning"></i>
              </div>
              <h4 className="fw-bold mb-2">For Admins</h4>
              <p className="text-muted">
                Manage users, moderate content, and monitor system analytics.
              </p>
              <div className="mt-2">
                <span className="badge bg-primary">User Management</span>
                <span className="badge bg-success ms-1">Analytics</span>
                <span className="badge bg-danger ms-1">Moderation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section (Optional) */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="glass-hero p-4">
              <h3 className="text-center mb-4">Platform Statistics</h3>
              <div className="row text-center">
                <div className="col-md-3">
                  <div>
                    <h2 className="text-primary fw-bold">500+</h2>
                    <p className="text-muted">Active Jobs</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div>
                    <h2 className="text-success fw-bold">1000+</h2>
                    <p className="text-muted">Students</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div>
                    <h2 className="text-warning fw-bold">200+</h2>
                    <p className="text-muted">Companies</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div>
                    <h2 className="text-info fw-bold">95%</h2>
                    <p className="text-muted">Success Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;