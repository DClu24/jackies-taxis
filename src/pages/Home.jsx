import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <img src="/logo.png" alt="Jackie's Taxis Logo" className="hero-logo" />
          <h1 className="hero-title">Welcome to Jackie's Taxis</h1>
          <p className="hero-subtitle">
            Your Reliable Ride, Anytime, Anywhere
          </p>
          <p className="hero-description">
            Experience professional taxi services with comfort, safety, and punctuality. 
            Available 24/7 for all your transportation needs.
          </p>
          <Link to="/booking" className="cta-button">
            Book Your Ride Now
          </Link>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Why Choose Jackie's Taxis?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast & Reliable</h3>
            <p>Quick response times and dependable service you can count on.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safe & Secure</h3>
            <p>Professional drivers with excellent safety records and clean vehicles.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Affordable Rates</h3>
            <p>Competitive pricing with transparent fares and no hidden charges.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🕐</div>
            <h3>24/7 Available</h3>
            <p>Round-the-clock service for early morning or late night rides.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Booking</h3>
            <p>Simple online booking system for your convenience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Top Rated</h3>
            <p>Highly rated by customers for excellent service and professionalism.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Ride with Us?</h2>
          <p>Book your taxi in just a few clicks and enjoy a comfortable journey.</p>
          <Link to="/booking" className="cta-button-secondary">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
