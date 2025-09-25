import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Never Miss What's Trending</h1>
        <p className="hero-subtitle">
          Real-time social media intelligence across Instagram, Twitter (X), YouTube, 
          and Google Trends. Stay ahead of viral content and emerging conversations.
        </p>
        <div className="hero-buttons">
          <button className="cta-button primary">Start Free Trial</button>
          <button className="cta-button secondary">View Demo</button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>50K+</h3>
            <p>Trends Analyzed Daily</p>
          </div>
          <div className="stat">
            <h3>4</h3>
            <p>Platforms Integrated</p>
          </div>
          <div className="stat">
            <h3>99.9%</h3>
            <p>Real-time Accuracy</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;