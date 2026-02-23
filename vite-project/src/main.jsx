import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import PerformanceMonitor from './components/PerformanceMonitor.jsx';
import './index.css';

// Performance measurement
if (typeof window !== 'undefined' && window.performance) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0];
      if (perfData) {
        console.log('⚡ Performance Metrics:');
        console.log(`  DOM Content Loaded: ${perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart}ms`);
        console.log(`  Load Complete: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        console.log(`  Total Load Time: ${perfData.loadEventEnd - perfData.fetchStart}ms`);
      }

      // Report Web Vitals if available
      if ('web-vital' in window) {
        console.log('📊 Web Vitals available');
      }
    }, 0);
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PerformanceMonitor />
    <App />
  </React.StrictMode>
);
