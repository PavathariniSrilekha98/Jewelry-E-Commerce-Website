import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import './Jewel.css';

import Anklet1 from '../Image/Anklet1.webp';
import Anklet2 from '../Image/Anklet2.jpg';
import Anklet3 from '../Image/Anklet3.webp';
import Anklet4 from '../Image/Anklet4.webp';
import Anklet5 from '../Image/Anklet5.jpg';
import Anklet6 from '../Image/Anklet6.jpg';
import Anklet7 from '../Image/Anklet7.webp';
import Anklet8 from '../Image/Anklet8.jpg';
import Anklet9 from '../Image/Anklet9.webp';

const anklets = [
  { name: 'Silver Shine', price: '₹899', image: Anklet1 },
  { name: 'Golden Chain', price: '₹1299', image: Anklet2 },
  { name: 'Pearl Drop', price: '₹1499', image: Anklet3 },
  { name: 'Ghungroo Glam', price: '₹1099', image: Anklet4 },
  { name: 'Rose Glow', price: '₹1799', image: Anklet5 },
  { name: 'Diamond Touch', price: '₹1999', image: Anklet6 },
  { name: 'Minimal Chain', price: '₹899', image: Anklet7 },
  { name: 'Layered Beauty', price: '₹1199', image: Anklet8 },
  { name: 'Boho Vibe', price: '₹1399', image: Anklet9 },
];

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 768, min: 0 },
    items: 1,
  },
};

const AnkletCarousel = () => {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">👣 Trendy Anklets Collection</h2>
      <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={3000}>
        {anklets.map((item, index) => (
          <div key={index} className="bangle-card" style={{ margin: '10px' }}>
            <img src={item.image} alt={item.name} className="bangle-img" />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default AnkletCarousel;