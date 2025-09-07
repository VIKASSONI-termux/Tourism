import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const About = () => {
  return (
    <div className="container mt-5 pt-5">
      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h1 className="display-4 fw-bold text-primary mb-3">
            <i className="fas fa-info-circle me-3"></i>
            About Chhattisgarh Tourism
          </h1>
          <p className="lead text-muted">
            Discover the heart of India through our comprehensive tourism platform
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="row mb-5">
        <div className="col-lg-6">
          <h2 className="fw-bold text-primary mb-4">Our Mission</h2>
          <p className="lead mb-4">
            To showcase the rich cultural heritage, natural beauty, and diverse attractions of Chhattisgarh to travelers worldwide.
          </p>
          <p className="text-muted">
            We are committed to promoting sustainable tourism practices while preserving the unique tribal culture and pristine landscapes that make Chhattisgarh a truly special destination.
          </p>
        </div>
        <div className="col-lg-6">
          <div className="bg-light p-4 rounded">
            <h4 className="fw-bold mb-3">What We Offer</h4>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                Curated destination guides
              </li>
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                Easy booking system
              </li>
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                Local expertise and insights
              </li>
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                Cultural experiences
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="bg-primary text-white p-4 rounded">
            <div className="row text-center">
              <div className="col-md-3 mb-3">
                <h3 className="fw-bold">25+</h3>
                <p className="mb-0">Destinations</p>
              </div>
              <div className="col-md-3 mb-3">
                <h3 className="fw-bold">50K+</h3>
                <p className="mb-0">Happy Visitors</p>
              </div>
              <div className="col-md-3 mb-3">
                <h3 className="fw-bold">15+</h3>
                <p className="mb-0">Years Experience</p>
              </div>
              <div className="col-md-3 mb-3">
                <h3 className="fw-bold">4.8</h3>
                <p className="mb-0">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="fw-bold text-primary mb-4 text-center">Why Choose Us</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-map-marked-alt fa-3x text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Expert Guidance</h5>
                  <p className="card-text">
                    Our team of travel experts provides personalized recommendations and insider tips for the best experience.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Safe & Secure</h5>
                  <p className="card-text">
                    We prioritize your safety with verified accommodations and trusted local partners.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <i className="fas fa-heart fa-3x text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Local Experience</h5>
                  <p className="card-text">
                    Immerse yourself in authentic tribal culture and traditional experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="row">
        <div className="col-12">
          <div className="bg-light p-4 rounded">
            <h3 className="fw-bold text-primary mb-3">Get in Touch</h3>
            <div className="row">
              <div className="col-md-6">
                <p className="mb-2">
                  <i className="fas fa-map-marker-alt text-primary me-2"></i>
                  <strong>Address:</strong> Raipur, Chhattisgarh, India
                </p>
                <p className="mb-2">
                  <i className="fas fa-phone text-primary me-2"></i>
                  <strong>Phone:</strong> +91 123 456 7890
                </p>
                <p className="mb-2">
                  <i className="fas fa-envelope text-primary me-2"></i>
                  <strong>Email:</strong> info@cgtourism.com
                </p>
              </div>
              <div className="col-md-6">
                <p className="mb-2">
                  <i className="fas fa-clock text-primary me-2"></i>
                  <strong>Hours:</strong> Mon - Fri: 9:00 AM - 6:00 PM
                </p>
                <p className="mb-2">
                  <i className="fas fa-globe text-primary me-2"></i>
                  <strong>Website:</strong> www.cgtourism.com
                </p>
                <div className="mt-3">
                  <a href="#" className="text-primary me-3">
                    <i className="fab fa-facebook fa-lg"></i>
                  </a>
                  <a href="#" className="text-primary me-3">
                    <i className="fab fa-twitter fa-lg"></i>
                  </a>
                  <a href="#" className="text-primary me-3">
                    <i className="fab fa-instagram fa-lg"></i>
                  </a>
                  <a href="#" className="text-primary">
                    <i className="fab fa-youtube fa-lg"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 