import React from 'react';
import './Visualizations.css';

export default function Visualizations(){
  return (
    <section className="visualizations" id="visualizations">
      <div className="container">
        <h2>Visualization Ideas</h2>
        <p className="lead">Present trends as concise, actionable visuals so teams can react quickly.</p>

        <div className="viz-grid">
          <div className="viz-card">
            <h4>Top Viral Content</h4>
            <p>Cards: "Top 5 Viral Reels Today" with thumbs, reach, and growth rate.</p>
          </div>

          <div className="viz-card">
            <h4>Trend Over Time</h4>
            <p>Line charts showing interest volume and cross-platform comparisons.</p>
          </div>

          <div className="viz-card">
            <h4>Heat Maps</h4>
            <p>Which categories or regions are heating up right now.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
