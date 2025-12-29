# Curiosity Closet - React Shopping Website

A modern, responsive e-commerce website built with React and TypeScript, converted from the original HTML/CSS/JS shopping website.

## Features

- **Modern React Architecture**: Built with React 18 and TypeScript
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Shopping Cart**: Full cart functionality with add, remove, and quantity updates
- **User Authentication**: Login/logout functionality with context management
- **Product Categories**: Men's, Women's, and Children's clothing sections
- **Product Filtering**: Filter by price, category, and sort options
- **Payment Integration**: Complete checkout flow with payment form
- **State Management**: React Context for cart and authentication
- **Modern UI/UX**: Clean, modern design with smooth animations

## Project Structure

```
my-react-app/
│
├── node_modules/
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Cart.tsx
│   │   ├── Mens.tsx
│   │   ├── Womens.tsx
│   │   ├── Childrens.tsx
│   │   └── Payment.tsx
│   │
│   ├── context/
│   │   ├── CartContext.tsx
│   │   └── AuthContext.tsx
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.tsx
│   └── index.css
│
├── package.json
└── README.md
```

## Technologies Used

- **React 18** - Frontend framework
- **TypeScript** - Type safety and better development experience
- **React Router DOM** - Client-side routing
- **React Context API** - State management
- **CSS3** - Styling with modern CSS features
- **Font Awesome** - Icons
- **Google Fonts** - Typography
- **Fake Store API** - Product data

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-react-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Features Overview

### Home Page
- Hero section with call-to-action buttons
- Featured products showcase
- Trending products section
- Customer testimonials
- Newsletter subscription

### Product Pages
- Men's, Women's, and Children's clothing categories
- Product filtering and sorting
- Add to cart functionality
- Responsive product grid

### Shopping Cart
- View cart items
- Update quantities
- Remove items
- Calculate totals with tax and shipping
- Proceed to checkout

### Authentication
- Login/logout functionality
- Protected routes
- User session management

### Payment
- Complete checkout form
- Order summary
- Payment processing simulation

## Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes and orientations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For any questions or support, please contact the development team.

---

**Curiosity Closet** - Discover Your Style