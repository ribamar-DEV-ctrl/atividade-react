import React, { useState } from 'react';

const Contato = () => {
  // Estado para capturar os dados do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você integraria com um serviço de e-mail (como EmailJS)
    alert(`Obrigado, ${formData.nome}! Sua mensagem foi enviada.`);
    
    // Limpa o formulário após o envio
    setFormData({ nome: '', email: '', mensagem: '' });
  };

  return (
    <section id="contato" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h2 style={{ color: '#ff0000', marginBottom: '30px' }}>CONTATO</h2>
      
      <div className="contato-card">
        <form onSubmit={handleSubmit} style={formStyle}>
          <input 
            type="text" 
            placeholder="Seu Nome" 
            value={formData.nome}
            onChange={(e) => setFormData({...formData, nome: e.target.value})}
            required 
            style={inputStyle}
          />
          <input 
            type="email" 
            placeholder="Seu E-mail" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
            style={inputStyle}
          />
          <textarea 
            placeholder="Sua Mensagem" 
            value={formData.mensagem}
            onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
            required 
            style={{...inputStyle, height: '120px', resize: 'none'}}
          />
          <button type="submit" className="btn-enviar">
            Enviar Mensagem
          </button>
        </form>
      </div>
    </section>
  );
};

// Estilos rápidos para manter a organização
const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '500px',
  margin: '0 auto',
  gap: '15px'
};

const inputStyle = {
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #ff0000',
  backgroundColor: '#1a1a1a',
  color: '#ff0000',
  outline: 'none'
};

export default Contato;