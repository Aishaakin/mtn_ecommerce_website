import React from 'react';
import { useCart } from '../context/CartContext';
import styles from '../styles/cartitem.module.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className={styles.cartItem}>
      <div className={styles.cartItemImage}>
        <img src={item.image} alt={item.name} className={styles.cartItemImage} />
      </div>
      
      <div className={styles.cartItemDetails}>
        <h3 className={styles.cartItemName}>{item.name}</h3>
        <p className={styles.cartItemDescription}>{item.description}</p>
        <div className={styles.cartItemPrice}>₦{item.price}</div>
      </div>

      <div className={styles.cartItemQuantity}>
        <label htmlFor={`quantity-${item.id}`}>Qty:</label>
        <div className={styles.quantityControls}>
          <button 
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
            className={styles.quantityBtn}
          >
            -
          </button>
          <input
            id={`quantity-${item.id}`}
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
            className={styles.quantityInput}
          />
          <button 
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className={styles.quantityBtn}
          >
            +
          </button>
        </div>
      </div>

      <div className={styles.cartItemTotal}>
        <div className={styles.itemTotalAmount}>
          ₦{(item.price * item.quantity).toFixed(2)}
        </div>
      </div>

      <div className={styles.cartItemActions}>
        <button 
          onClick={handleRemove}
          className={styles.removeBtn}
          aria-label={`Remove ${item.name} from cart`}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;