import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { StateContext } from './context/StateContext.jsx'; // ✅
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <StateContext>
      <App />
     </StateContext>
    </BrowserRouter>
    
  </StrictMode>
);
