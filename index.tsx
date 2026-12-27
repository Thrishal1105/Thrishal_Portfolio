import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { pathToSection } from './seo';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const initialSection = pathToSection(window.location.pathname);

const app = (
  <React.StrictMode>
    <App initialSection={initialSection} />
  </React.StrictMode>
);

if (rootElement.hasChildNodes() && !rootElement.innerHTML.includes('<!--APP_HTML-->')) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
