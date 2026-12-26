import { createRoot } from 'react-dom/client';

import { App } from './App';
import './styles/index.scss';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Missing portfolio root element');
}

createRoot(root).render(<App />);
