import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback products
      setProducts([
        {
          id: 'f1',
          title: "Men's Casual Shirt",
          price: 39.99,
          description: "Comfortable casual shirt for everyday wear",
          image: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
          category: "men's clothing"
        },
        {
          id: 'f2',
          title: "Women's Summer Dress",
          price: 49.99,
          description: "Elegant summer dress for any occasion",
          image: "https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
          category: "women's clothing"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      img: product.image
    });
    showNotification(`${product.title} added to cart!`);
  };

  const showNotification = (message: string) => {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  const clothingProducts = products.filter(p => 
    p.category === "men's clothing" || p.category === "women's clothing"
  ).slice(0, 6);

  const accessories = products.filter(p => 
    p.category === "jewelery" || p.category === "electronics"
  ).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <h1>Discover Your Style</h1>
          <p>Explore our curated collection of fashion-forward clothing and accessories.</p>
          <div className="hero-buttons">
            <a href="#clothing" className="btn btn-primary">Shop New Arrivals</a>
            <a href="#collection-showcase" className="btn btn-secondary">View Collections</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features">
        <div className="icon-container">
          <div className="img-wrapper">
            <img src="https://cdn-icons-png.flaticon.com/512/2037/2037457.png" alt="Free Delivery" />
          </div>
          <h4>Free Delivery</h4>
        </div>
        <div className="icon-container">
          <div className="img-wrapper">
            <img src="https://cdn-icons-png.flaticon.com/512/1611/1611179.png" alt="Money Back Guarantee" />
          </div>
          <h4>Money Back Guarantee</h4>
        </div>
        <div className="icon-container">
          <div className="img-wrapper">
            <img src="https://cdn-icons-png.flaticon.com/512/4185/4185148.png" alt="Always Support" />
          </div>
          <h4>Always Support</h4>
        </div>
        <div className="icon-container">
          <div className="img-wrapper">
            <img src="https://cdn-icons-png.flaticon.com/512/2527/2527857.png" alt="Secure Payment" />
          </div>
          <h4>Secure Payment</h4>
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section">
        <h2 className="section-title">Trending This Season</h2>
        <p className="section-subtitle">
          Discover our most popular items that are flying off the shelves. 
          Stay ahead of the fashion curve with these must-have pieces.
        </p>
        
        <div className="trending-products-row" style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap',
          marginTop: '2rem'
        }}>
          {[
            {
              id: 't1',
              name: 'Premium Cotton T-Shirt',
              price: 29.99,
              image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
            },
            {
              id: 't2',
              name: 'Designer Denim Jacket',
              price: 89.99,
              image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
            },
            {
              id: 't3',
              name: 'Elegant Summer Dress',
              price: 59.99,
              image: 'https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
            },
            {
              id: 't4',
              name: 'Classic Leather Watch',
              price: 119.99,
              image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
            }
          ].map(product => (
            <div key={product.id} className="card" style={{ maxWidth: '280px' }}>
              <div className="card-img">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="card-details">
                <h3>{product.name}</h3>
                <div className="card-footer">
                  <span className="price">${product.price}</span>
                  <button 
                    className="add-to-cart"
                    onClick={() => handleAddToCart({
                      id: product.id,
                      title: product.name,
                      price: product.price,
                      description: '',
                      image: product.image,
                      category: 'trending'
                    })}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collection Showcase */}
      <section id="collection-showcase" className="collection-showcase">
        <div className="collection-item">
          <img src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Men's Collection" />
          <div className="collection-overlay">
            <h3>Men's Collection</h3>
            <p>Discover the latest trends in men's fashion</p>
            <a href="/mens" className="shop-now-btn">Shop Now</a>
          </div>
        </div>
        
        <div className="collection-item">
          <img src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Women's Collection" />
          <div className="collection-overlay">
            <h3>Women's Collection</h3>
            <p>Explore our stylish women's fashion</p>
            <a href="/womens" className="shop-now-btn">Shop Now</a>
          </div>
        </div>
        
        <div className="collection-item">
          <img src="https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Children's Collection" />
          <div className="collection-overlay">
            <h3>Children's Collection</h3>
            <p>Adorable styles for your little ones</p>
            <a href="/childrens" className="shop-now-btn">Shop Now</a>
          </div>
        </div>
      </section>

      {/* Clothing Section */}
      <section id="clothing">
        <h2 className="section-heading">Clothing for Men and Women</h2>
        <div className="card-container">
          {loading ? (
            <div>Loading products...</div>
          ) : (
            clothingProducts.map(product => (
              <div key={product.id} className="card">
                <div className="card-img">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="card-details">
                  <h3>{product.title}</h3>
                  <p>{product.description.substring(0, 50)}...</p>
                  <div className="card-footer">
                    <span className="price">${product.price}</span>
                    <button 
                      className="add-to-cart"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Don't just take our word for it. Here's what our happy customers have to say about their shopping experience.
        </p>
        
        <div className="testimonial-container">
          <div className="testimonial-card">
            <p className="testimonial-text">
              "I absolutely love the quality of clothes from Curiosity Closet. The attention to detail and the unique designs make them stand out from other brands."
            </p>
            <div className="testimonial-author">
              <div className="author-img">
                <img src="https://res.cloudinary.com/dixdiy3uj/image/upload/v1742212717/WhatsApp_Image_2025-03-17_at_17.26.58_ce823a4e_oep53s.jpg" alt="Tripti" />
              </div>
              <div className="author-info">
                <h4>Tripti</h4>
                <p>Fashion Blogger</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <p className="testimonial-text">
              "The customer service is exceptional! I had an issue with my order and they resolved it immediately. Will definitely shop here again."
            </p>
            <div className="testimonial-author">
              <div className="author-img">
                <img src="https://res.cloudinary.com/dixdiy3uj/image/upload/v1742212546/WhatsApp_Image_2025-03-17_at_17.20.09_d2def6e5_bmo0dq.jpg" alt="Ashish" />
              </div>
              <div className="author-info">
                <h4>Ashish</h4>
                <p>Loyal Customer</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card">
            <p className="testimonial-text">
              "I bought a dress for a special occasion and received so many compliments! The fit was perfect and the material was high quality."
            </p>
            <div className="testimonial-author">
              <div className="author-img">
                <img src="https://res.cloudinary.com/dixdiy3uj/image/upload/v1742211930/WhatsApp_Image_2025-03-17_at_17.11.31_b3d48414_ywxxpc.jpg" alt="Sachin" />
              </div>
              <div className="author-info">
                <h4>Sachin</h4>
                <p>Event Planner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section id="accessories">
        <h2 className="section-heading">Accessories for Men and Women</h2>
        <div className="card-container">
          {accessories.map(product => (
            <div key={product.id} className="card">
              <div className="card-img">
                <img src={product.image} alt={product.title} />
              </div>
              <div className="card-details">
                <h3>{product.title}</h3>
                <p>{product.description.substring(0, 50)}...</p>
                <div className="card-footer">
                  <span className="price">${product.price}</span>
                  <button 
                    className="add-to-cart"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h2 className="section-title">Join Our Newsletter</h2>
        <p className="section-subtitle">
          Subscribe to receive updates on new arrivals, special offers, and exclusive discounts.
        </p>
        
        <form className="newsletter-form" onSubmit={(e) => {
          e.preventDefault();
          const email = (e.target as HTMLFormElement).email.value;
          if (email) {
            showNotification(`Thank you for subscribing with ${email}!`);
            (e.target as HTMLFormElement).reset();
          }
        }}>
          <input 
            type="email" 
            name="email"
            className="newsletter-input" 
            placeholder="Enter your email address" 
            required 
          />
          <button type="submit" className="newsletter-btn">Subscribe</button>
        </form>
      </section>
    </div>
  );
};

export default Home;