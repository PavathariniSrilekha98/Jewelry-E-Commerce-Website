import React from 'react';
import Slider from 'react-slick';

import Alli from '../Image/Alli.jpg';
import Colour from '../Image/Colour.jpg';
import Pink from '../Image/Pink.jpg';
import Red from '../Image/Red.jpg';
import Thamarai from '../Image/Thamarai.jpg';
import White from '../Image/White.jpg';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const flowers = [
  { title: 'Alli', Image: Alli },
  { title: 'Colour', Image: Colour },
  { title: 'Pink', Image: Pink },
  { title: 'Red', Image: Red },
  { title: 'Thamarai', Image: Thamarai },
  { title: 'White', Image: White },
];

const Flower = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="container mt-5" style={{ backgroundColor: 'palegoldenrod' }}>
      <Slider {...settings}>
        {flowers.map((flower, index) => (
          <div key={index} className="p-2">
            <div className="card h-100">
              <img
                src={flower.Image}
                alt={flower.title}
                style={{ maxHeight: '200px', objectFit: 'cover', display: 'block', margin: '0 auto' }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{flower.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Flower;
