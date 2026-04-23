import React from 'react';
import './Jewel.css';

import Earing1 from '../Image/Earing1.png';
import Earing2 from '../Image/Earing2.webp';
import Earing3 from '../Image/Earing3.webp';
import Earing4 from '../Image/Earing4.webp';
import Earing5 from '../Image/Earing5.webp';
import Earing6 from '../Image/Earing6.webp';

const earrings = [
  { name: 'Sunlit Pearl Drops', price: 1890, image: Earing1 },
  { name: 'Crimson Gold Hoops', price: 2099, image: Earing2 },
  { name: 'Vintage Star Studs', price: 1490, image: Earing3 },
  { name: 'Diamond Touch Drop', price: 2690, image: Earing4 },
  { name: 'Rose Loop Charms', price: 1750, image: Earing5 },
  { name: 'Classic Twin Dangles', price: 1950, image: Earing6 },
];

const Earring = () => {
  return (
    <div className="bangle-container">
      <h2 className="bangle-title">✨ Elegant Earrings Collection</h2>
      <div className="bangle-grid">
        {earrings.map((item, index) => (
          <div className="bangle-card" key={index}>
            <img src={item.image} alt={item.name} className="bangle-img" />
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Earring;