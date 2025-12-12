import { useState } from 'react';
import './Booking.css';

function Booking() {
  const [formData, setFormData] = useState({
    serviceType: '',
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    pickupTime: '',
    passengers: '1',
    luggage: '0',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('');

  const serviceTypes = [
    { value: 'standard', label: 'Standard Taxi', price: '$10+' },
    { value: 'airport', label: 'Airport Transfer', price: '$45+' },
    { value: 'executive', label: 'Executive Service', price: '$75+' },
    { value: 'group', label: 'Group Transport', price: '$90+' },
    { value: 'medical', label: 'Medical Transport', price: '$30+' },
    { value: 'hourly', label: 'Hourly Rental', price: '$50/hr+' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Service type validation
    if (!formData.serviceType) {
      newErrors.serviceType = 'Please select a service type';
    }

    // Pickup location validation
    if (!formData.pickupLocation.trim()) {
      newErrors.pickupLocation = 'Pickup location is required';
    } else if (formData.pickupLocation.trim().length < 3) {
      newErrors.pickupLocation = 'Pickup location must be at least 3 characters';
    }

    // Dropoff location validation
    if (!formData.dropoffLocation.trim()) {
      newErrors.dropoffLocation = 'Drop-off location is required';
    } else if (formData.dropoffLocation.trim().length < 3) {
      newErrors.dropoffLocation = 'Drop-off location must be at least 3 characters';
    }

    // Check if pickup and dropoff are the same
    if (formData.pickupLocation.trim().toLowerCase() === formData.dropoffLocation.trim().toLowerCase()) {
      newErrors.dropoffLocation = 'Drop-off location must be different from pickup location';
    }

    // Date validation
    if (!formData.pickupDate) {
      newErrors.pickupDate = 'Pickup date is required';
    } else {
      const selectedDate = new Date(formData.pickupDate);
      if (selectedDate < today) {
        newErrors.pickupDate = 'Pickup date cannot be in the past';
      }
    }

    // Time validation
    if (!formData.pickupTime) {
      newErrors.pickupTime = 'Pickup time is required';
    } else if (formData.pickupDate) {
      const selectedDate = new Date(formData.pickupDate);
      const now = new Date();
      
      // If date is today, check if time is in the future
      if (selectedDate.toDateString() === now.toDateString()) {
        const [hours, minutes] = formData.pickupTime.split(':');
        const selectedTime = new Date();
        selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        if (selectedTime <= now) {
          newErrors.pickupTime = 'Pickup time must be in the future';
        }
      }
    }

    // Passengers validation
    const passengersNum = parseInt(formData.passengers);
    if (passengersNum < 1 || passengersNum > 8) {
      newErrors.passengers = 'Number of passengers must be between 1 and 8';
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitStatus('error');
      // Scroll to first error
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Simulate form submission
    setSubmitStatus('success');
    console.log('Booking submitted:', formData);
    
    // Reset form
    setFormData({
      serviceType: '',
      pickupLocation: '',
      dropoffLocation: '',
      pickupDate: '',
      pickupTime: '',
      passengers: '1',
      luggage: '0',
      name: '',
      email: '',
      phone: '',
      specialRequests: ''
    });
    setErrors({});

    // Clear success message after 7 seconds
    setTimeout(() => {
      setSubmitStatus('');
    }, 7000);
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="booking">
      <section className="booking-hero">
        <img src="/logo.png" alt="Jackie's Taxis Logo" className="booking-hero-logo" />
        <h1>Book Your Ride</h1>
        <p>Reserve Your Taxi in Just a Few Steps</p>
      </section>

      <section className="booking-content">
        <div className="booking-container">
          {submitStatus === 'success' && (
            <div className="alert alert-success">
              <h3>✓ Booking Confirmed!</h3>
              <p>Thank you for choosing Jackie's Taxis! We've received your booking request and will send a confirmation email shortly. A driver will be assigned to your ride and you'll receive their details before your scheduled pickup time.</p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="alert alert-error">
              <h3>⚠ Please Review Your Information</h3>
              <p>There are some errors in your booking form. Please correct them and try again.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="booking-form" noValidate>
            <div className="form-section">
              <h2>🚕 Service Details</h2>
              
              <div className="form-group">
                <label htmlFor="serviceType">Service Type *</label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className={errors.serviceType ? 'error' : ''}
                >
                  <option value="">Select a service</option>
                  {serviceTypes.map(service => (
                    <option key={service.value} value={service.value}>
                      {service.label} ({service.price})
                    </option>
                  ))}
                </select>
                {errors.serviceType && <span className="error-message">{errors.serviceType}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickupLocation">Pickup Location *</label>
                  <input
                    type="text"
                    id="pickupLocation"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className={errors.pickupLocation ? 'error' : ''}
                    placeholder="Enter pickup address"
                  />
                  {errors.pickupLocation && <span className="error-message">{errors.pickupLocation}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="dropoffLocation">Drop-off Location *</label>
                  <input
                    type="text"
                    id="dropoffLocation"
                    name="dropoffLocation"
                    value={formData.dropoffLocation}
                    onChange={handleChange}
                    className={errors.dropoffLocation ? 'error' : ''}
                    placeholder="Enter destination address"
                  />
                  {errors.dropoffLocation && <span className="error-message">{errors.dropoffLocation}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickupDate">Pickup Date *</label>
                  <input
                    type="date"
                    id="pickupDate"
                    name="pickupDate"
                    value={formData.pickupDate}
                    onChange={handleChange}
                    className={errors.pickupDate ? 'error' : ''}
                    min={getMinDate()}
                  />
                  {errors.pickupDate && <span className="error-message">{errors.pickupDate}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="pickupTime">Pickup Time *</label>
                  <input
                    type="time"
                    id="pickupTime"
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleChange}
                    className={errors.pickupTime ? 'error' : ''}
                  />
                  {errors.pickupTime && <span className="error-message">{errors.pickupTime}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="passengers">Number of Passengers *</label>
                  <select
                    id="passengers"
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className={errors.passengers ? 'error' : ''}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                  {errors.passengers && <span className="error-message">{errors.passengers}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="luggage">Pieces of Luggage</label>
                  <select
                    id="luggage"
                    name="luggage"
                    value={formData.luggage}
                    onChange={handleChange}
                  >
                    {[0, 1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>👤 Contact Information</h2>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests or Notes</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Any special requirements? (e.g., child seat, wheelchair accessible, pet-friendly)"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Confirm Booking
              </button>
              <p className="form-note">
                * Required fields | By booking, you agree to our terms and conditions
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Booking;
