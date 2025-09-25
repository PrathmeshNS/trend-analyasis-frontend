import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📊',
      title: 'Multi-Platform Aggregation',
      description: 'Unified view of trends from Instagram, Twitter, YouTube, and Google Trends'
    },
    {
      icon: '🔍',
      title: 'Advanced Categorization',
      description: 'Organized by platform, content type, sentiment, and emerging themes'
    },
    {
      icon: '📈',
      title: 'Real-time Visualization',
      description: 'Live graphs, heat maps, and trend predictions'
    },
    {
      icon: '🤖',
      title: 'AI-Powered Insights',
      description: 'Smart summaries, theme grouping, and predictive analytics'
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <h2>Powerful Features for Trend Analysis</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;