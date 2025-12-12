# 🚕 Jackie's Taxis - Taxi Ride Booking Application

A modern, fully-featured taxi booking website built with React, React Router, and Vite. This application provides a complete user experience for booking taxi rides with form validation, multiple pages, and responsive design.

## ✨ Features

### Pages
- **Home** - Landing page with hero section and key features
- **About Us** - Company information, mission, values, and statistics
- **Services** - Detailed service offerings (Standard Taxi, Airport Transfer, Executive Service, Group Transport, Medical Transport, Hourly Rental)
- **Contact** - Contact form with validation and company contact information
- **Booking** - Comprehensive ride booking form with advanced validation

### Key Functionality
✅ **Multi-page Navigation** - Seamless navigation between all pages using React Router  
✅ **Form Validation** - Advanced client-side validation for both Contact and Booking forms  
✅ **Responsive Design** - Mobile-friendly layout that works on all screen sizes  
✅ **Modern UI** - Beautiful gradient designs, smooth animations, and professional styling  
✅ **User Feedback** - Success and error messages for form submissions  

## 🎯 Booking Form Validation

The booking form includes comprehensive validation:
- ✓ Service type selection (required)
- ✓ Pickup and drop-off locations (minimum 3 characters, must be different)
- ✓ Date validation (cannot be in the past)
- ✓ Time validation (must be in the future if booking for today)
- ✓ Passenger count (1-8 passengers)
- ✓ Contact information (name, email, phone number with regex validation)
- ✓ Real-time error display with clear error messages

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **React Router DOM** - Client-side routing
- **Vite 7.2.4** - Build tool and dev server
- **CSS3** - Styling with modern features (Grid, Flexbox, Animations)

## 📁 Project Structure

```
jackies-taxis/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Main navigation bar
│   │   ├── Navigation.css
│   │   ├── Footer.jsx           # Footer component
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx             # Homepage
│   │   ├── Home.css
│   │   ├── About.jsx            # About Us page
│   │   ├── About.css
│   │   ├── Services.jsx         # Services page
│   │   ├── Services.css
│   │   ├── Contact.jsx          # Contact page with form
│   │   ├── Contact.css
│   │   ├── Booking.jsx          # Booking page with validation
│   │   └── Booking.css
│   ├── App.jsx                  # Main app with routes
│   ├── App.css
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd jackies-taxis
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design Features

- **Gradient Color Scheme** - Purple/blue gradient for headers and key elements
- **Golden Accents** - Yellow/gold for call-to-action buttons
- **Card-based Layout** - Modern card designs with hover effects
- **Smooth Animations** - CSS animations for better user experience
- **Mobile Responsive** - Adapts beautifully to all screen sizes

## 🔗 Navigation Flow

All pages are interconnected through:
1. Main navigation bar (always visible at top)
2. Call-to-action buttons throughout the site
3. Footer links for quick access
4. Strategic placement of "Book Now" buttons

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px

## 🔒 Form Validation Details

### Contact Form
- Name (minimum 2 characters)
- Email (valid email format)
- Phone (valid phone number format)
- Subject (required)
- Message (minimum 10 characters)

### Booking Form
- All contact form validations
- Service type selection
- Location validations
- Date/time validations
- Passenger count validation
- Real-time error feedback

## 🌟 Future Enhancements

Potential features for future development:
- Backend integration for real bookings
- Payment gateway integration
- User authentication and profiles
- Ride tracking in real-time
- Driver assignment system
- Email confirmation system
- Price calculator
- Multi-language support

## 📄 License

This project is part of a learning exercise and is available for educational purposes.

## 👨‍💻 Development

Built with ❤️ using React and Vite for optimal performance and developer experience.

---

**Note**: This is a front-end demonstration project. The booking and contact forms simulate submission without actual backend processing.
