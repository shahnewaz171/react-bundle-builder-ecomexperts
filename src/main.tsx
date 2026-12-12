import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import NotificationProvider from '@/components/core/NotificationProvider';
import App from '@/App';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
  <StrictMode>
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </StrictMode>
);
