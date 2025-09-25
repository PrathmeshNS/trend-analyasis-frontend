import React from 'react';
import './TrendAnalysis.css';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { timeSeries, topViral } from '../../data/mockTrends';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function TrendAnalysis(){
  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Cross-platform Trend Volume (last 24h)' },
    },
    interaction: { mode: 'index', intersect: false },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <section className="trend-analysis" id="trend-analysis">
      <div className="container">
        <h2>Trend Analysis — Demo</h2>
        <p className="lead">This demo uses mock data to show a combined trend line across platforms and a "Top Viral" list for quick action.</p>

        <div className="analysis-grid">
          <div className="chart-card">
            <Line options={options} data={timeSeries} />
          </div>

          <div className="top-viral">
            <h3>Top Viral Right Now</h3>
            <ul>
              {topViral.map((item, idx) => (
                <li key={idx} className="viral-item">
                  <div className="viral-left">
                    <strong className="viral-title">{item.title}</strong>
                    <span className="viral-platform">{item.platform}</span>
                  </div>
                  <div className="viral-right">
                    <span className="viral-metric">{item.metric}</span>
                    <span className="viral-growth">{item.growth}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="hint">Use this card list to jump to content, draft copy, or create alerts.</p>
          </div>
        </div>

        <div className="analysis-notes">
          <h4>Notes & Next Steps</h4>
          <ul>
            <li>Pin top items, open source URLs, and capture creators for outreach.</li>
            <li>Combine with sentiment layer to surface risky or high-opportunity trends.</li>
            <li>Feed raw time-series into a short-term growth predictor for 24-hour forecasting.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
