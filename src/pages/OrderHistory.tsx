import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config/api';

interface OrderItem {
  id: number;
  productName: string;
  productPrice: number;
  quantity: number;
  purchaseDate: string;
  purchaseTime: string;
  orderId: string;
  productImage?: string;
}

const OrderHistory: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const userId = localStorage.getItem('userId');
    if (userId) {
      fetchOrders(Number(userId));
    }
  }, [isLoggedIn, navigate]);

  const fetchOrders = async (userId: number) => {
    try {
  const response = await fetch(`${API_URL}/api/orders/user/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  };

  const getDeliveryDate = (orderDate: string) => {
    const date = new Date(orderDate);
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  };

  const isDelivered = (orderDate: string) => {
    const order = new Date(orderDate);
    const delivery = new Date(orderDate);
    delivery.setDate(delivery.getDate() + 4);
    const today = new Date();
    return today >= delivery;
  };

  const groupedOrders = orders.reduce((acc, order) => {
    if (!acc[order.orderId]) {
      acc[order.orderId] = [];
    }
    acc[order.orderId].push(order);
    return acc;
  }, {} as Record<string, OrderItem[]>);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Loading orders...</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <div className="page-title">
        <h1>Order History</h1>
        <p>View all your past orders</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        {Object.keys(groupedOrders).length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
          }}>
            <i className="fa fa-shopping-bag" style={{ fontSize: '60px', color: '#ccc', marginBottom: '20px' }}></i>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet. Start shopping now!</p>
            <button 
              onClick={() => navigate('/')}
              style={{
                marginTop: '1rem',
                padding: '0.8rem 2rem',
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {Object.entries(groupedOrders).map(([orderId, items]) => {
              const orderDate = items[0].purchaseDate;
              const totalPrice = items.reduce((sum, item) => sum + (item.productPrice * item.quantity), 0);
              
              return (
                <div key={orderId}>
                  {items.map((item, index) => (
                    <div key={item.id} style={{
                      backgroundColor: 'white',
                      borderBottom: index === items.length - 1 ? 'none' : '2px solid #e0e0e0',
                      padding: '1.5rem 2rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: '600' }}>
                          {item.productName}
                        </h3>
                        <p style={{ margin: '0.25rem 0', color: '#666', fontSize: '0.95rem' }}>
                          Seller: Curiosity Closet
                        </p>
                        <p style={{ margin: '0.5rem 0', fontSize: '1.3rem', fontWeight: '600' }}>
                          ₹{item.productPrice.toFixed(2)} 
                          <span style={{ fontSize: '0.95rem', color: '#666', fontWeight: 'normal' }}>
                            {' '}x {item.quantity}
                          </span>
                        </p>
                      </div>
                      <div style={{
                        width: '120px',
                        height: '120px',
                        backgroundColor: '#f5f5f5',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: '1px solid #e0e0e0'
                      }}>
                        {item.productImage ? (
                          <img 
                            src={item.productImage} 
                            alt={item.productName}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover'
                            }}
                          />
                        ) : (
                          <div style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#999'
                          }}>
                            <i className="fas fa-image" style={{ fontSize: '2rem' }}></i>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Order Status Timeline */}
                  <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem 2rem',
                    borderBottom: '2px solid #e0e0e0'
                  }}>
                    <div style={{
                      borderLeft: `3px solid ${isDelivered(orderDate) ? '#4caf50' : '#ffa726'}`,
                      paddingLeft: '1.5rem',
                      position: 'relative'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.2rem' }}>
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          backgroundColor: '#4caf50',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'absolute',
                          left: '-15px'
                        }}>
                          <i className="fas fa-check" style={{ color: 'white', fontSize: '14px' }}></i>
                        </div>
                        <span style={{ fontSize: '1rem', marginLeft: '0.5rem' }}>
                          Order Confirmed, {formatDate(orderDate)}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          backgroundColor: isDelivered(orderDate) ? '#4caf50' : '#ffa726',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'absolute',
                          left: '-15px'
                        }}>
                          {isDelivered(orderDate) ? (
                            <i className="fas fa-check" style={{ color: 'white', fontSize: '14px' }}></i>
                          ) : (
                            <i className="fas fa-clock" style={{ color: 'white', fontSize: '14px' }}></i>
                          )}
                        </div>
                        <span style={{ fontSize: '1rem', marginLeft: '0.5rem' }}>
                          {isDelivered(orderDate) ? 'Delivered' : 'In Transit'}, {getDeliveryDate(orderDate)}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{
                      marginTop: '1.5rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid #e0e0e0',
                      color: '#666',
                      fontSize: '0.95rem'
                    }}>
                      Order #{orderId}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
