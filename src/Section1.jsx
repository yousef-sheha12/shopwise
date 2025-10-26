import React from 'react'
import image from './assets/banner8.jpg';
const Section1 = () => {
  return (
    <div>
      <section>
        <img className='img1' src={image} alt="image 1" width={1530} height={650}/>
        <p className='top'>New Tranding</p>
        <h1>Sofa Collection</h1>
        <p className='bottom'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit illo id nemo voluptates nam molestias est quibusdam fugiat eveniet reprehenderit.</p>
        <button className='shop'>SHOP NOW</button>
      </section>
    </div>
  );
};

export default Section1;
