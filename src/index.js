import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const websiteId = process.env.REACT_APP_UMAMI_WEBSITE_ID;
if (websiteId && window.location.hostname === 'aarichan.github.io') {
  const tracker = document.createElement('script');
  tracker.src = 'https://cloud.umami.is/script.js';
  tracker.dataset.websiteId = websiteId;
  tracker.dataset.tag = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  tracker.dataset.doNotTrack = 'true';
  document.head.appendChild(tracker);
}

const root = document.getElementById('root');
const homepage = <React.StrictMode><App /></React.StrictMode>;

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, homepage);
} else {
  ReactDOM.createRoot(root).render(homepage);
}
