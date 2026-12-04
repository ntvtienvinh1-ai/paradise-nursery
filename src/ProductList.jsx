import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

// Ảnh dùng placehold.co làm ảnh tạm; bạn có thể thay bằng link ảnh cây thật
const img = (text) => `https://placehold.co/200x200/2e7d32/ffffff?text=${text}`;

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: img('Snake+Plant'), cost: 15 },
      { name: 'Spider Plant', image: img('Spider+Plant'), cost: 12 },
      { name: 'Peace Lily', image: img('Peace+Lily'), cost: 18 },
      { name: 'Boston Fern', image: img('Boston+Fern'), cost: 20 },
      { name: 'Rubber Plant', image: img('Rubber+Plant'), cost: 17 },
      { name: 'Aloe Vera', image: img('Aloe+Vera'), cost: 14 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: img('Lavender'), cost: 20 },
      { name: 'Jasmine', image: img('Jasmine'), cost: 18 },
      { name: 'Rosemary', image: img('Rosemary'), cost: 15 },
      { name: 'Mint', image: img('Mint'), cost: 12 },
      { name: 'Lemon Balm', image: img('Lemon+Balm'), cost: 14 },
      { name: 'Basil', image: img('Basil'), cost: 10 },
    ],
  },
  {
    category: 'Succulents and Cacti',
    plants: [
      { name: 'Jade Plant', image: img('Jade+Plant'), cost: 14 },
      { name: 'Echeveria', image: img('Echeveria'), cost: 11 },
      { name: 'Barrel Cactus', image: img('Barrel+Cactus'), cost: 16 },
      { name: 'Zebra Haworthia', image: img('Zebra+Haworthia'), cost: 13 },
      { name: 'Burros Tail', image: img('Burros+Tail'), cost: 19 },
      { name: 'Christmas Cactus', image: img('Christmas+Cactus'), cost: 22 },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  // Tổng số lượng sản phẩm trong giỏ, tự cập nhật khi giỏ hàng thay đổi
  const calculateTotalQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  // Nếu một cây bị xóa khỏi giỏ, bật lại nút Add to Cart cho cây đó
  useEffect(() => {
    setAddedToCart((prev) => {
      const updated = {};
      cartItems.forEach((item) => {
        if (prev[item.name]) updated[item.name] = true;
      });
      return updated;
    });
  }, [cartItems]);

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prev) => ({ ...prev, [product.name]: true }));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar hiển thị ở cả trang sản phẩm và trang giỏ hàng */}
      <div className="navbar">
        <div className="navbar-logo">
          <a href="/" onClick={handleHomeClick}>
            <h3>Paradise Nursery</h3>
          </a>
        </div>
        <div className="navbar-links">
          <a href="/" onClick={handleHomeClick}>Home</a>
          <a href="/" onClick={handlePlantsClick}>Plants</a>
          <a href="/" onClick={handleCartClick} className="cart-link">
            🛒 Cart
            <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category) => (
            <div key={category.category}>
              <h1 className="category-title">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <h3 className="product-title">{plant.name}</h3>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className="product-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
