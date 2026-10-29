import {createRoot} from 'react-dom/client';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/500.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Registra o Service Worker imediatamente para suporte offline completo
registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(<App />);
