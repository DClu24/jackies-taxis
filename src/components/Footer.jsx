import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <img src="/logo.png" alt="Jackie's Taxis Logo" className="footer-logo-img" />
            <h3>Jackie's Taxis</h3>
          </div>
          <p>Your reliable ride, anytime, anywhere. Serving the community with excellence since 2010.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/booking">Book a Ride</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li>Standard Taxi</li>
            <li>Airport Transfer</li>
            <li>Executive Service</li>
            <li>Group Transport</li>
            <li>Medical Transport</li>
            <li>Hourly Rental</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul>
            <li>📞 +1 (555) 123-4567</li>
            <li>✉️ info@jackiestaxis.com</li>
            <li>📍 123 Main Street, Downtown, NY 10001</li>
            <li>⏰ 24/7 Service Available</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Jackie's Taxis. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <span>•</span>
          <a href="#">Terms of Service</a>
          <span>•</span>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
