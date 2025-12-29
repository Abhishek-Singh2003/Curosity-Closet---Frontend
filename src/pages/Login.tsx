import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config/api';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (data.success) {
        login(email, password);
        const userId = data.user.id;
        localStorage.setItem('userId', userId.toString());
        const username = data.user.username || 'User';
        showNotification(`Thanks for login, ${username}!`);
        setTimeout(() => navigate('/home'), 2000);
      } else {
        setError(data.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    }
  };

  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--primary-color)';
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
    notification.style.transform = 'translateY(100px)';
    notification.style.opacity = '0';
    notification.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
    notification.style.zIndex = '1001';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateY(0)';
      notification.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateY(100px)';
      notification.style.opacity = '0';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 2000);
  };

  return (
    <div className="login-container">
      <header className="brand-header">
        <h1 className="brand-title">Curiosity <span>Closet</span></h1>
        <p className="brand-tagline">Discover Your Style, Express Your Story</p>
      </header>

      <main className="login-form-container">
        <div className="login-card">
          <h2 className="login-title">Welcome Back</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-container">
                <i className="fas fa-envelope input-icon"></i>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-container" style={{ position: 'relative' }}>
                <i className="fas fa-lock input-icon"></i>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <i 
                  className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                    color: '#757575'
                  }}
                ></i>
              </div>
            </div>

            {error && (
              <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <div className="remember-forgot" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <label className="remember-me" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}>
                <input type="checkbox" id="remember" name="remember" />
                Remember me
              </label>
              <a href="/forgot-password" className="forgot-password" style={{
                color: 'var(--primary-color)',
                textDecoration: 'none',
                fontSize: '0.9rem'
              }}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-button">
              <span>Login</span>
            </button>

            <div className="social-login" style={{ textAlign: 'center' }}>
              <p style={{
                color: '#757575',
                marginBottom: '1rem',
                position: 'relative'
              }}>
                Or continue with
              </p>
              <div className="social-icons" style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem'
              }}>
                <button type="button" className="social-icon" title="Login with Google" style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f9f9f9',
                  color: '#333',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  <i className="fab fa-google"></i>
                </button>
                <button type="button" className="social-icon" title="Login with Facebook" style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f9f9f9',
                  color: '#333',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  <i className="fab fa-facebook-f"></i>
                </button>
                <button type="button" className="social-icon" title="Login with Twitter" style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f9f9f9',
                  color: '#333',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  <i className="fab fa-twitter"></i>
                </button>
              </div>
            </div>

            <div className="register-link" style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              color: '#757575'
            }}>
              Don't have an account? <a href="/signup" style={{
                color: 'var(--primary-color)',
                textDecoration: 'none',
                fontWeight: '500'
              }}>Sign up</a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;