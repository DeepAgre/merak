import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/legacy.css'
import './styles/logo.css'
import './styles/buttons.css'
import './styles/product-card.css'
import './styles/ribbon.css'
import './styles/header.css'
import './styles/footer.css'
import App from './App.jsx'
import 'lenis/dist/lenis.css'
import './styles/motion.css'
import './styles/phase4.css'
import './styles/phase6.css'

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
