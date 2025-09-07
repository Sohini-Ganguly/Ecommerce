// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import { BrowserRouter } from 'react-router-dom';
// import App from './App.tsx';
// import { CartProvider } from './contexts/CartContext';  // ✅ Make sure this path is correct
// import { UIProvider } from './contexts/UIContext';      // ✅ Same here
// import './index.css';

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <CartProvider>         
//       <UIProvider>        
//         <BrowserRouter>
//           <App />
//         </BrowserRouter>
//       </UIProvider>
//     </CartProvider>
//   </StrictMode>
// );
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);