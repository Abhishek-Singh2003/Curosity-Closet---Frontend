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

const Mens: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchMensProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, categoryFilter, priceFilter, sortBy]);

  const fetchMensProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products/category/men\'s%20clothing');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching men\'s products:', error);
      // Fallback products
      setProducts([
        {
          id: 'm1',
          title: "Men's Casual Shirt",
          price: 39.99,
          description: "Comfortable casual shirt for everyday wear",
          image: "https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
          category: "men's clothing"
        },
        {
          id: 'm2',
          title: "Men's Denim Jacket",
          price: 79.99,
          description: "Classic denim jacket for a stylish look",
          image: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
          category: "men's clothing"
        }
      ]);
    } finally {
      setLoading(false);
    }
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
        // In a real app, you'd sort by date
        filtered.reverse();
        break;
      default:
        // popularity - keep original order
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
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="page-banner-content">
          <h1>Men's Collection</h1>
          <p>Discover the latest trends in men's fashion</p>
        </div>
      </div>
      
      {/* Filter Section */}
      <div className="filter-container">
        <div className="filter-wrapper">
          <div className="filter-options">
            <select 
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="shirts">Shirts</option>
              <option value="t-shirts">T-Shirts</option>
              <option value="pants">Pants</option>
              <option value="shorts">Shorts</option>
              <option value="jackets">Jackets</option>
              <option value="sweaters">Sweaters</option>
              <option value="suits">Suits</option>
              <option value="shoes">Shoes</option>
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
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading men's products...</div>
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
                  <p>{product.description ? product.description.substring(0, 50) + '...' : ''}</p>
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

export default Mens;