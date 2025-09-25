import React from 'react';
import './DataSources.css';

export default function DataSources(){
  return (
    <section className="data-sources" id="data-sources">
      <div className="container">
        <h2>Data Sources & Collection</h2>
        <p className="lead">Flexible ingestion strategies for hackathons or production: APIs, scraping, or mock datasets to simulate trends.</p>

        <div className="sources-grid">
          <div className="source-card">
            <h3>APIs</h3>
            <p>Prefer official APIs (YouTube Data API, Instagram Graph, X API, Google Trends). Rate limits and auth required.</p>
          </div>

          <div className="source-card">
            <h3>Scraping / Streams</h3>
            <p>For rapid prototyping, lightweight scraping or public streams can fill gaps when APIs are restricted.</p>
          </div>

          <div className="source-card">
            <h3>Mock Data</h3>
            <p>Generate synthetic trending items and time series to demo visualisations and AI summarization during hackathons.</p>
          </div>
        </div>

        <p className="note">Edge cases: missing metadata, geo/time normalization, and deduplication across platforms should be handled early in the pipeline.</p>
      </div>
    </section>
  )
}
