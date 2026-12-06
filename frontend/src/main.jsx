import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { SessaoProvider } from './sessao/SessaoProvider';
import './estilos.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <SessaoProvider>
      <App />
    </SessaoProvider>
  </BrowserRouter>
);
