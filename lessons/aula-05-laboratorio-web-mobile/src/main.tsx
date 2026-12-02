import React from 'react';
import { createRoot } from 'react-dom/client';
import ProjetoUniversal from '../shared/ProjetoUniversal';
import './style.css';

function App() {
  return <main><header><span>IFMA · AULA 05</span><h1>Laboratório Web ↔ Mobile</h1><p>Um componente compartilhado; duas sessões independentes.</p></header>
    <div className="previews">
      <section aria-label="Prévia web"><h2>Web</h2><ProjetoUniversal /></section>
      <section className="mobile" aria-label="Prévia móvel"><h2>Prévia móvel</h2><ProjetoUniversal /><p>Renderização estreita no navegador, não um emulador.</p></section>
    </div>
  </main>;
}
createRoot(document.getElementById('root')!).render(<App />);
