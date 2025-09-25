import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import PlatformShowcase from './components/PlatformShowcase/PlatformShowcase';
import DataSources from './components/DataSources/DataSources';
import Visualizations from './components/Visualizations/Visualizations';
import TrendAnalysis from './components/TrendAnalysis/TrendAnalysis';
import AICapabilities from './components/AICapabilities/AICapabilities';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
  <Hero />
  <Features />
  <PlatformShowcase />
  <DataSources />
  <Visualizations />
  <TrendAnalysis />
  <AICapabilities />
  <CTA />
      <Footer />
    </div>
  );
}

export default App;