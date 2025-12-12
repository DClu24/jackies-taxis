import './About.css';

function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <img src="/logo.png" alt="Jackie's Taxis Logo" className="about-hero-logo" />
        <h1>About Jackie's Taxis</h1>
        <p>Your Trusted Transportation Partner Since 2010</p>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2010, Jackie's Taxis has grown from a small family business 
              into one of the most trusted taxi services in the region. What started 
              with just two vehicles and a commitment to excellent service has evolved 
              into a fleet of modern, comfortable taxis serving thousands of satisfied 
              customers every year.
            </p>
            <p>
              Our founder, Jackie Thompson, had a vision: to create a taxi service that 
              prioritizes customer satisfaction, safety, and reliability above all else. 
              Today, that vision continues to drive everything we do.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              At Jackie's Taxis, our mission is simple: to provide safe, comfortable, 
              and reliable transportation services that exceed our customers' expectations. 
              We believe that every journey matters, whether it's a trip to the airport, 
              a ride to work, or a night out with friends.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>🎯 Reliability</h3>
                <p>We're always on time and ready to serve you.</p>
              </div>
              <div className="value-item">
                <h3>🤝 Integrity</h3>
                <p>Honest service with transparent pricing.</p>
              </div>
              <div className="value-item">
                <h3>❤️ Customer Focus</h3>
                <p>Your satisfaction is our top priority.</p>
              </div>
              <div className="value-item">
                <h3>🌟 Excellence</h3>
                <p>Committed to the highest standards of service.</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Why Choose Us?</h2>
            <ul className="benefits-list">
              <li>✓ Professional, licensed, and experienced drivers</li>
              <li>✓ Clean, well-maintained, and comfortable vehicles</li>
              <li>✓ 24/7 availability for your convenience</li>
              <li>✓ Competitive and transparent pricing</li>
              <li>✓ Easy online booking system</li>
              <li>✓ Excellent customer service and support</li>
              <li>✓ Safe and secure rides you can trust</li>
            </ul>
          </div>

          <div className="about-section stats-section">
            <h2>Our Impact</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years of Service</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50,000+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">25+</div>
                <div className="stat-label">Professional Drivers</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
