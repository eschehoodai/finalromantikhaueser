import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.tsx';

const rootElement = document.getElementById('root')!;
rootElement.querySelector('.ssg-crawler-content')?.remove();

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

document.documentElement.classList.remove('js-booting');
const bootTimer = (window as Window & { __ssgBootFallbackTimer?: number }).__ssgBootFallbackTimer;
if (bootTimer) {
  window.clearTimeout(bootTimer);
}
