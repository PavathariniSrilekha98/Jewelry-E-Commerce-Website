import React from 'react';
import Bangle from './Bangle';
import ChainCarousel from './ChainCarousel';
import Earring from './Earring';
import AnkletCarousel from './AnkletCarousel';

const Home = () => {
  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '30px 0' }}> Welcome to Luxurious Jewels</h2>
      <Bangle />
      <ChainCarousel />
      <Earring />
      <AnkletCarousel />
    </div>
  );
};

export default Home;