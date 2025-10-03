import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import logo from '../assets/Images/logo.png'
import styles from '../styles/navbar.module.css';

const Header = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();

  const cartItemsCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
   
       <nav className={styles.nav}>  
        <Link to="/" className={styles.logo}><img src={logo} alt="MTN logo" className={styles.logoImage} /></Link>
   
          <Link to="/" className={styles.navLink}>Products</Link>
          
          {user ? (
            <>
              <span className={styles.welcome}>Welcome, {user.name}</span>
              <button onClick={logout} className={styles.logoutButton}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.navLink}>Login</Link>
              <Link to="/signup" className={styles.navLink}>Sign Up</Link>
            </>
          )}
          
          <Link to="/cart" className={styles.cartLink}>
            Cart ({cartItemsCount})
          </Link>
        </nav>
  );
};

export default Header;