import React from 'react';
import ProductCard from '../components/ProductCard';
import router_one from '../assets/Images/4G_router.png';
import router_two from '../assets/Images/mtn_router.jpg';
import router_three from '../assets/Images/mtn-4G_router.png';
import doorbell from '../assets/Images/mtn-doorbell_camera.png';
import one_eye from '../assets/Images/mtn-one_eye_camera.png';
import stand_eye from '../assets/Images/mtn-stand_eye_camera.png';
import survel from '../assets/Images/mtn-surveillance-camera.png';
import styles from '../styles/homepage.module.css';
import { Link } from 'react-router-dom';

// to loop through the products
const products = [
  {
    id: 1,
    name: "4G Router (Standard)",
    description: "Wireless, broadband internet solution that offers fast browsing and download speed",
    price: 18000,
    image: router_one
  },
  {
    id: 2,
    name: "EyeSyte WiFi + GSM Intelligence Security Alarm System",
    description: "EyeSyte Wi-Fi + GSM Intelligence Security Alarm System provides a sensor based alarm monitoring in homes and offices. ",
    price: 57500,
    image: router_two
  },
  {
    id: 3,
    name: "MTN Broadband MiFi",
    description: "Wireless, broadband internet solution that offers fast browsing and download speed",
    price: 15000,
    image: router_three
  },
  {
    id: 4,
    name: "EyeSyte Smart Doorbell",
    description: "gives you a close up view of visitors who approach your door, enabling you to see them and have two-way conversation from the comfort of your mobile phone, whether you are home or not.",
    price: 250000,
    image: doorbell
  },
  {
    id: 5,
    name: "EyeSyte Smart PTZ Camera",
    description: "A security camera with motion tracking capability, the PTZ camera can move and track subjects, enabling each camera to cover a wide zone. ",
    price: 25000,
    image: one_eye
  },
  {
    id: 6,
    name: "EyeSyte Battery Camera",
    description: "is wireless camera designed to be used both indoors and outdoors; with superb battery efficiency enabling it to operate for up to 3 months before requiring a  recharge",
    price: 93000,
    image: stand_eye
  },
  {
    id: 7,
    name: "EyeSyte 4G Surveillance Camera",
    description: "EyeSyte 4G Surveillance Camera comes equipped with a solar panel and batteries enabling deployment anywhere with a 4G signal. PTZ functionality supports 360 degrees coverage",
    price: 195500,
    image: survel
  }
];

const Home = () => {
  return (
    <div className={styles.home}>
      <div className={styles.container}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Welcome to MTN Store</h1>
          <p className={styles.heroSubtitle}>Discover the latest MTN products and services</p>
          <Link to="/signup" className={styles.shopButton}>Shop Now</Link>
        </div>

        {/* Main Content */}
        {/* <div className={styles.header}>
          <h1 className={styles.title}>MTN Products</h1>
          <p className={styles.subtitle}>Quality products for your connectivity needs</p>
        </div> */}
        <div className={styles.productsGrid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;