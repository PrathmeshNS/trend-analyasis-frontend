import React from 'react';
import './PlatformShowcase.css';

const PlatformShowcase = () => {
  const platforms = [
    {
      name: 'Instagram',
      icon: '📸',
      trends: ['#ReelsChallenge', 'Viral Filters', 'Top Creators', 'Emerging Audio']
    },
    {
      name: 'Twitter (X)',
      icon: '🐦',
      trends: ['Breaking News', 'Political Discourse', 'Meme Trends', 'Community Discussions']
    },
    {
      name: 'YouTube',
      icon: '🎥',
      trends: ['Viral Shorts', 'Educational Content', 'Music Trends', 'Creator Spotlights']
    },
    {
      name: 'Google Trends',
      icon: '🔍',
      trends: ['Search Patterns', 'Regional Interests', 'Seasonal Topics', 'News Queries']
    }
  ];

  return (
    <section className="platform-showcase">
      <div className="container">
        <h2>Comprehensive Platform Coverage</h2>
        <div className="platforms-grid">
          {platforms.map((platform, index) => (
            <div key={index} className="platform-card">
              <div className="platform-header">
                <span className="platform-icon">{platform.icon}</span>
                <h3>{platform.name}</h3>
              </div>
              <ul className="trends-list">
                {platform.trends.map((trend, trendIndex) => (
                  <li key={trendIndex}>• {trend}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformShowcase;