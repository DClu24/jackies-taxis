import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      icon: '🚕',
      title: 'Standard Taxi',
      description: 'Comfortable and affordable rides for everyday travel needs.',
      features: ['4-passenger capacity', 'Air-conditioned vehicles', 'GPS tracking', 'Competitive rates'],
      price: 'From $10'
    },
    {
      id: 2,
      icon: '✈️',
      title: 'Airport Transfer',
      description: 'Reliable airport pickup and drop-off services available 24/7.',
      features: ['Flight tracking', 'Meet & greet service', 'Luggage assistance', 'Fixed rates'],
      price: 'From $45'
    },
    {
      id: 3,
      icon: '👔',
      title: 'Executive Service',
      description: 'Premium vehicles for business travelers and special occasions.',
      features: ['Luxury vehicles', 'Professional drivers', 'Wi-Fi available', 'Complimentary water'],
      price: 'From $75'
    },
    {
      id: 4,
      icon: '🚐',
      title: 'Group Transport',
      description: 'Spacious vehicles for family trips, events, and group outings.',
      features: ['Up to 8 passengers', 'Extra luggage space', 'Perfect for events', 'Group discounts'],
      price: 'From $90'
    },
    {
      id: 5,
      icon: '🏥',
      title: 'Medical Transport',
      description: 'Safe and comfortable rides for medical appointments.',
      features: ['Wheelchair accessible', 'Trained drivers', 'Door-to-door service', 'Patient care'],
      price: 'From $30'
    },
    {
      id: 6,
      icon: '⏰',
      title: 'Hourly Rental',
      description: 'Book a taxi for multiple stops and extended trips.',
      features: ['Flexible scheduling', 'Multiple destinations', '3+ hour minimum', 'Cost-effective'],
      price: 'From $50/hr'
    }
  ];

  return (
    <div className="services">
      <section className="services-hero">
        <img src="/logo.png" alt="Jackie's Taxis Logo" className="services-hero-logo" />
        <h1>Our Services</h1>
        <p>Comprehensive Transportation Solutions for Every Need</p>
      </section>

      <section className="services-content">
        <div className="services-container">
          <div className="services-intro">
            <h2>What We Offer</h2>
            <p>
              At Jackie's Taxis, we provide a wide range of transportation services 
              to meet all your needs. From quick city rides to airport transfers and 
              special events, we've got you covered. All our services come with our 
              guarantee of safety, comfort, and professionalism.
            </p>
          </div>

          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
                <div className="service-price">{service.price}</div>
                <Link to="/booking" className="service-book-btn">
                  Book Now
                </Link>
              </div>
            ))}
          </div>

          <div className="services-cta">
            <h2>Need a Custom Service?</h2>
            <p>
              Have specific transportation requirements? We offer customized solutions 
              for corporate clients, events, and special occasions.
            </p>
            <Link to="/contact" className="contact-btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
