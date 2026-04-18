import React from 'react';

const Home = () => {
  return (
    <section id="home" style={homeStyle}>
      <div style={contentStyle}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
          Olá, Tudo bem!
        </h1>
        <h2 style={{ color: '#ff0000', fontSize: '2rem', marginBottom: '10px' }}>
          Eu sou José Ribamar Alves Ferreira
        </h2>
        <h3 style={{ color: '#ff0000', fontWeight: '500', marginBottom: '15px' }}>
          Aluno de Sistemas para Internet
        </h3>
        <p style={{ fontSize: '1.2rem', lineHeight: '1.6', maxWidth: '600px' }}>
          Sou estudante do Curso de Tecnologia em Sistema para Internet, no polo de Olho D'água do Piauí.
        </p>
      </div>
    </section>
  );
};

<button onClick={() => window.location.href='/projetos'}>Acessar</button>

// Estilos para alinhar à esquerda e dar espaçamento
const homeStyle = {
  padding: '120px 10% 40px 10%', // Espaço para o header fixo
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  minHeight: '40vh'
};

const contentStyle = {
  textAlign: 'left', // Garante o alinhamento à esquerda
  animation: 'fadeLeft 1s ease'
};

export default Home;