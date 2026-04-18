import React from 'react';

const listaProjetos = [
  { nome: "Portfólio Pessoal", desc: "Site criado com HTML, CSS e JS." },
  { nome: "Projeto Integrador 1", desc: "Escopo de um aplicativo." },
  { nome: "AvisaÁgua", desc: "Controle de consumo de água." }
];

const Projetos = () => (
  <section id="projetos" style={{ padding: '50px 10%' }}>
    <h2 style={{ textAlign: 'center', color: '#ff0000' }}>Meus Projetos</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
      {listaProjetos.map((p, i) => (
        <div key={i} className="projeto-card">
          <h3>{p.nome}</h3>
          <p>{p.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

<button onClick={() => document.getElementById('projetos').scrollIntoView()}>Acessar</button>

export default Projetos;