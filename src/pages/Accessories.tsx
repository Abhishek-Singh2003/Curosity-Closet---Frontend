import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

const Accessories: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchAccessories();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, categoryFilter, priceFilter, sortBy]);

  const fetchAccessories = () => {
    const accessoriesProducts: Product[] = [
      {
        id: 'a1',
        title: 'Leather Handbag',
        price: 89.99,
        description: 'Premium leather handbag for everyday use',
        image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'bags'
      },
      {
        id: 'a2',
        title: 'Classic Watch',
        price: 149.99,
        description: 'Elegant watch with leather strap',
        image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'watches'
      },
      {
        id: 'a3',
        title: 'Leather Belt',
        price: 34.99,
        description: 'Genuine leather belt with metal buckle',
        image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'belts'
      },
      {
        id: 'a4',
        title: 'Sunglasses',
        price: 59.99,
        description: 'UV protection sunglasses',
        image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'sunglasses'
      },
      {
        id: 'a5',
        title: 'Gold Necklace',
        price: 199.99,
        description: 'Elegant gold-plated necklace',
        image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'jewelry'
      },
      {
        id: 'a6',
        title: 'Baseball Cap',
        price: 24.99,
        description: 'Adjustable baseball cap',
        image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'hats'
      },
      {
        id: 'a7',
        title: 'Silk Scarf',
        price: 44.99,
        description: 'Luxurious silk scarf',
        image: 'https://images.pexels.com/photos/6069002/pexels-photo-6069002.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'scarves'
      },
      {
        id: 'a8',
        title: 'Backpack',
        price: 69.99,
        description: 'Durable backpack for travel',
        image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'bags'
      },
      {
        id: 'a9',
        title: 'Smart Watch',
        price: 299.99,
        description: 'Smart watch with fitness tracking',
        image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'watches'
      },
      {
        id: 'a10',
        title: 'Wallet',
        price: 39.99,
        description: 'Leather wallet with multiple compartments',
        image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'wallets'
      },
      {
        id: 'a11',
        title: 'Earrings',
        price: 79.99,
        description: 'Sterling silver earrings',
        image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'jewelry'
      },
      {
        id: 'a12',
        title: 'Winter Hat',
        price: 29.99,
        description: 'Warm knitted winter hat',
        image: 'https://images.pexels.com/photos/984619/pexels-photo-984619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'hats'
      }
    ];
    
    setProducts(accessoriesProducts);
  };

  const filterAndSortProducts = () => {
    let filtered = [...products];

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(product => product.category === categoryFilter);
    }

    if (priceFilter !== 'all') {
      const [min, max] = priceFilter.split('-').map(p => p === '100+' ? Infinity : parseInt(p));
      filtered = filtered.filter(product => {
        if (max === Infinity) return product.price >= min;
        return product.price >= min && product.price <= max;
      });
    }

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
      <div className="page-banner" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="page-banner-content">
          <h1>Accessories Collection</h1>
          <p>Complete your look with our stylish accessories</p>
        </div>
      </div>
      
      <div className="filter-container">
        <div className="filter-wrapper">
          <div className="filter-options">
            <select 
              id="category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="bags">Bags</option>
              <option value="watches">Watches</option>
              <option value="belts">Belts</option>
              <option value="sunglasses">Sunglasses</option>
              <option value="jewelry">Jewelry</option>
              <option value="hats">Hats</option>
              <option value="scarves">Scarves</option>
              <option value="wallets">Wallets</option>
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

      <section>
        <div className="card-container">
          {filteredProducts.length === 0 ? (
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

export default Accessories;
