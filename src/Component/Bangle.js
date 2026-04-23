import React from 'react';
import './Jewel.css';
import Modernwear from '../Image/Modernwear.webp';
import Newgold from '../Image/Newgold.png';
import Newone from '../Image/Newone.webp';
import Setbangal from '../Image/Setbangal.jpg';
import Threadgold from '../Image/Threadgold.webp';
import Traditional from '../Image/Traditional.webp';

const bangles = [
  { name: 'Modern Wear Bangle', price: 1500, image: Modernwear },
  { name: 'Gold Elegance', price: 5500, image: Newgold },
  { name: 'Classic Shine', price: 3500, image: Newone },
  { name: 'Designer Set', price: 4200, image: Setbangal },
  { name: 'Thread Gold Fusion', price: 2200, image: Threadgold },
  { name: 'Traditional Style', price: 3800, image: Traditional }
];

const Bangle = () => {
  return (
    <div className="bangle-container">
      <h2 className="bangle-title">💎 Timeless Bangale Treasure</h2>
      <div className="bangle-grid">
        {bangles.map((bangle, index) => (
          <div className="bangle-card" key={index}>
            <img src={bangle.image} alt={bangle.name} className="bangle-img" />
            <h3>{bangle.name}</h3>
            <p>Price: ₹{bangle.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bangle;