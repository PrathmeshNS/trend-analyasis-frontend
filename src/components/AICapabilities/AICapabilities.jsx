import React from 'react';
import './AICapabilities.css';

const AICapabilities = () => {
  const aiFeatures = [
    {
      title: 'Smart Trend Summarization',
      description: 'AI explains why content is going viral with contextual insights'
    },
    {
      title: 'Theme Grouping',
      description: 'Automatically clusters related trends into meaningful categories'
    },
    {
      title: 'Predictive Analytics',
      description: 'Forecasts trend growth and identifies emerging opportunities'
    },
    {
      title: 'Sentiment Analysis',
      description: 'Understand public perception with real-time sentiment tracking'
    }
  ];

  return (
    <section className="ai-capabilities">
      <div className="container">
        <h2>AI-Powered Intelligence Layer</h2>
        <div className="ai-features">
          {aiFeatures.map((feature, index) => (
            <div key={index} className="ai-feature">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        <div className="ai-demo">
          <div className="demo-card">
            <h4>Live AI Analysis Example</h4>
            <p>"#OceanConservation trending due to viral documentary and celebrity endorsements. Expected to grow 45% in next 24 hours."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AICapabilities;