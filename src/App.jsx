import React from 'react';
import Header from './components/Header';
import Home from './components/Home'; // O novo texto está aqui
import Sobre from './components/Sobre';
import Projetos from './components/Projetos';
import Contato from './components/Contato';
import './style.css';

function App() {
  return (
    <div style={{ background: '#0a0c10', color: 'white', minHeight: '100vh' }}>
      <header style={{ padding: '20px', textAlign: 'center', background: '#0f0f1a' }}>
        <h1 style={{ color: '#ff0000', margin: 0 }}>José Ribamar Alves Ferreira</h1>
      </header>
      
      <main>
        <Home /> {/* Texto de introdução à esquerda */}
        <Sobre />
        <Projetos />
        <Contato />
      </main>

      <footer style={{ textAlign: 'center', padding: '20px' }}>
        <p style={{ color: '#ff0000' }}>© 2026 - José Ribamar Alves Ferreira</p>
      </footer>
    </div>
  );
}

export default App;