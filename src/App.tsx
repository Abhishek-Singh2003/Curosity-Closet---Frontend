import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Cart from './pages/Cart';
import Mens from './pages/Mens';
import Womens from './pages/Womens';
import Childrens from './pages/Childrens';
import Accessories from './pages/Accessories';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import OrderHistory from './pages/OrderHistory';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isLoggedIn, checkLoginTimeout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn && !checkLoginTimeout()) {
      showNotification('Please login first!');
      setTimeout(() => navigate('/login', { replace: true }), 1500);
    }
  }, [isLoggedIn, checkLoginTimeout, navigate]);

  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = '#ff6b6b';
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
    notification.style.zIndex = '9999';
    notification.style.fontSize = '14px';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 1500);
  };

  if (!isLoggedIn && !checkLoginTimeout()) {
    return null;
  }

  return children;
};

function AppContent() {
  const { isLoggedIn } = useAuth();
  
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/mens" element={<ProtectedRoute><Mens /></ProtectedRoute>} />
          <Route path="/womens" element={<ProtectedRoute><Womens /></ProtectedRoute>} />
          <Route path="/childrens" element={<ProtectedRoute><Childrens /></ProtectedRoute>} />
          <Route path="/accessories" element={<ProtectedRoute><Accessories /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/order-history" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
          <Route path="/" element={isLoggedIn ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <Router>
            <AppContent />
          </Router>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;