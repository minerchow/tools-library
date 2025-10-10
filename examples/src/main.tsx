// 对于React 18，createRoot应该从react-dom/client导入
import { createRoot } from 'react-dom/client';
//@ts-ignore
import 'amfe-flexible';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <App />
);