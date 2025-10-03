import React from 'react';
import { useCart } from '../context/CartContext';
import styles from '../styles/productcard.module.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className={styles.productCard}>
      <img 
        src={product.image} 
        alt={product.name} 
        className={styles.productImage}
      />
      <h3 className={styles.productName}>{product.name}</h3>
      <p className={styles.productDescription}>{product.description}</p>
      <div className={styles.productPrice}>₦{product.price}</div>
      <button 
        onClick={() => addToCart(product)}
        className={styles.addToCartBtn}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;