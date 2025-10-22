import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store/configureStore';
import { Toaster } from 'react-hot-toast';

const ERROR_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

window.onerror = function (
  message,
  source,
  lineno,
  colno,
  error
) {
  if (!ERROR_WEBHOOK_URL) {
    console.warn('Error webhook URL is not defined');
    return;
  }

  fetch(ERROR_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: 'Runtime JS Error',
      status: 'Failure',
      summary: message,
      source,
      lineno,
      colno,
      stack: error?.stack || '',
    }),
  }).catch((err) => {
    console.error('Failed to send error to webhook:', err);
  });
};

const toastStyle = {
  duration: 4000,
  style: {
    background: "var(--white)",
    color: "var(--mid_dark-gray)",
    borderRadius: "8px",
    padding: "8px",
    fontSize: "14px",
    border: "1px solid #0078d9",
    animation: "slide-in 0.5s ease-out", // Ensure this animation exists in CSS
  },
  success: {
    icon: "✅",

  },
  error: {
    icon: "❌",
    style: {
      border: "1px solid #fb1416",
    },
  },
};

const container = document.getElementById('root');
if (!container) throw new Error("Root container missing in index.html");

ReactDOM.createRoot(container).render(
  <Provider store={store}>
    <Toaster position="top-right" toastOptions={toastStyle} />
    <App />
  </Provider>
);
