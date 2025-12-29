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

const Childrens: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [ageFilter, setAgeFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchChildrensProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, ageFilter, priceFilter, sortBy]);

  const fetchChildrensProducts = () => {
    // Mock children's products since the API doesn't have children's category
    const childrenProducts: Product[] = [
      {
        id: 'c1',
        title: "Children's T-Shirt",
        price: 15.99,
        description: "Comfortable cotton t-shirt for kids",
        image: "https://images.pexels.com/photos/35188/child-childrens-baby-children-s.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "t-shirts"
      },
      {
        id: 'c2',
        title: "Children's Jeans",
        price: 24.99,
        description: "Durable denim jeans for active kids",
        image: "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "pants"
      },
      {
        id: 'c3',
        title: "Children's Sneakers",
        price: 29.99,
        description: "Comfortable and stylish sneakers for kids",
        image: "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "shoes"
      },
      {
        id: 'c4',
        title: "Children's Hoodie",
        price: 22.99,
        description: "Warm hoodie for kids",
        image: "https://images.pexels.com/photos/6953867/pexels-photo-6953867.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "hoodies"
      },
      {
        id: 'c5',
        title: "Children's Dress",
        price: 34.99,
        description: "Beautiful dress for special occasions",
        image: "https://images.pexels.com/photos/5693889/pexels-photo-5693889.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "dresses"
      },
      {
        id: 'c6',
        title: "Children's Backpack",
        price: 19.99,
        description: "Colorful backpack for school or travel",
        image: "https://images.pexels.com/photos/3662840/pexels-photo-3662840.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "accessories"
      },
      {
        id: 'c7',
        title: "Children's Shorts",
        price: 18.99,
        description: "Comfortable shorts for summer",
        image: "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "shorts"
      },
      {
        id: 'c8',
        title: "Children's Jacket",
        price: 39.99,
        description: "Warm jacket for cold weather",
        image: "https://images.pexels.com/photos/6953867/pexels-photo-6953867.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "jackets"
      },
      {
        id: 'c9',
        title: "Children's Socks Pack",
        price: 12.99,
        description: "Colorful socks pack of 5",
        image: "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "socks"
      },
      {
        id: 'c10',
        title: "Children's Cap",
        price: 14.99,
        description: "Stylish cap for sunny days",
        image: "https://images.pexels.com/photos/35188/child-childrens-baby-children-s.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "caps"
      }
    ];
    
    setProducts(childrenProducts);
    setLoading(false);
  };

  const filterAndSortProducts = () => {
    let filtered = [...products];

    // Apply price filter
    if (priceFilter !== 'all') {
      const [min, max] = priceFilter.split('-').map(p => p === '100+' ? Infinity : parseInt(p));
      filtered = filtered.filter(product => {
        if (max === Infinity) return product.price >= min;
        return product.price >= min && product.price <= max;
      });
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.reverse();
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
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

  return (
    <div>
      {/* Page Banner */}
      <div className="page-banner" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="page-banner-content">
          <h1>Children's Collection</h1>
          <p>Adorable styles for your little ones</p>
        </div>
      </div>
      
      {/* Age Group Selection */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem',
        flexWrap: 'wrap'
      }}>
        {['Toddlers (2-4)', 'Kids (5-8)', 'Tweens (9-12)', 'Teens (13-16)'].map((ageGroup) => (
          <button
            key={ageGroup}
            className={`age-group ${ageFilter === ageGroup ? 'active' : ''}`}
            onClick={() => {
              setAgeFilter(ageGroup);
              showNotification(`Showing products for ${ageGroup}`);
            }}
            style={{
              padding: '0.8rem 1.5rem',
              border: '2px solid var(--primary-color)',
              borderRadius: '25px',
              backgroundColor: ageFilter === ageGroup ? 'var(--primary-color)' : 'transparent',
              color: ageFilter === ageGroup ? 'white' : 'var(--primary-color)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: '500'
            }}
          >
            {ageGroup}
          </button>
        ))}
      </div>
      
      {/* Filter Section */}
      <div className="filter-container">
        <div className="filter-wrapper">
          <div className="filter-options">
            <select 
              id="category-filter"
              value={ageFilter}
              onChange={(e) => setAgeFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="t-shirts">T-Shirts</option>
              <option value="pants">Pants</option>
              <option value="shorts">Shorts</option>
              <option value="dresses">Dresses</option>
              <option value="hoodies">Hoodies</option>
              <option value="jackets">Jackets</option>
              <option value="shoes">Shoes</option>
              <option value="socks">Socks</option>
              <option value="caps">Caps</option>
              <option value="accessories">Accessories</option>
            </select>
            
            <select 
              id="price-filter"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="all">All Prices</option>
              <option value="0-25">$0 - $25</option>
              <option value="25-50">$25 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100+">$100+</option>
            </select>
          </div>
          
          <div className="sort-options">
            <label htmlFor="sort-by">Sort By:</label>
            <select 
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popularity">Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section>
        <div className="card-container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading children's products...</div>
          ) : filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <h3>No products found</h3>
              <p>Try adjusting your filters to see more products.</p>
            </div>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className="card">
                <div className="card-img">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="card-details">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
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
    </div>
  );
};

export default Childrens;