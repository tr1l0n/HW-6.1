import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import "./styles.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename='/HW-6.1/'>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
