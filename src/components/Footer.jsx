import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold mb-3">
              <i className="fas fa-map-marked-alt me-2"></i>
              CG Tourism
            </h5>
            <p className="text-muted">
              Discover the hidden gems of Chhattisgarh with our comprehensive guide to the most beautiful destinations in Central India.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white fs-5">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          
          <div className="col-12 col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted text-decoration-none">
                  <i className="fas fa-home me-2"></i>Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/destinations" className="text-muted text-decoration-none">
                  <i className="fas fa-map me-2"></i>Destinations
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-muted text-decoration-none">
                  <i className="fas fa-info-circle me-2"></i>About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-muted text-decoration-none">
                  <i className="fas fa-envelope me-2"></i>Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="col-12 col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Contact Info</h6>
            <div className="text-muted">
              <p className="mb-2">
                <i className="fas fa-map-marker-alt me-2"></i>
                Chhattisgarh, India
              </p>
              <p className="mb-2">
                <i className="fas fa-phone me-2"></i>
                +91 123 456 7890
              </p>
              <p className="mb-2">
                <i className="fas fa-envelope me-2"></i>
                info@cgtourism.com
              </p>
            </div>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="row align-items-center">
          <div className="col-12 col-md-6 text-center text-md-start">
            <p className="mb-0 text-muted">
              &copy; 2025 CG Tourism. All rights reserved.
            </p>
          </div>
          <div className="col-12 col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="#" className="text-muted text-decoration-none">Privacy Policy</a>
              <a href="#" className="text-muted text-decoration-none">Terms of Service</a>
              <a href="#" className="text-muted text-decoration-none">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
