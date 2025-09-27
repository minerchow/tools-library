// 对于React 18，createRoot应该从react-dom/client导入
import { createRoot } from 'react-dom/client';
import React from 'react';
//@ts-ignore
import App from './App';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);