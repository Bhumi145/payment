import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: 'url(/vite.svg)' }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Welcome to Razorpay Demo</h1>
          <p className="hero-subtitle">Experience seamless payments with our React frontend</p>
          <button className="hero-button">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
