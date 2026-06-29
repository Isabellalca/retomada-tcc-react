import React from 'react'

function App() {
  return (
    <div style={{
      padding: '40px 20px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#f4f7f6',
      minHeight: '100vh',
      color: '#333',
      display: 'block',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      
      {/* Cabeçalho do Projeto */}
      <header style={{
        backgroundColor: '#0078d4',
        padding: '24px',
        borderRadius: '8px',
        color: '#fff',
        marginBottom: '24px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '28px' }}>{/* Título do Trabalho */} Roteriza Brasil</h1>
        <p style={{ margin: '0', fontSize: '16px', opacity: '0.9' }}><strong>Assunto:</strong> Roteiro de viagens</p>
      </header>

      {/* Identificação da Turma */}
      <div style={{
        backgroundColor: '#fff',
        padding: '16px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        borderLeft: '4px solid #0078d4',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <p style={{ margin: '0', fontSize: '16px' }}><strong>Turma:</strong> INF2FM</p>
      </div>

      {/* Lista de Integrantes */}
      <section style={{
        backgroundColor: '#fff',
        padding: '24px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#0078d4', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
          Integrantes do Grupo
        </h2>
        <ul style={{ margin: '0', paddingLeft: '20px', lineHeight: '2' }}>
          <li>Arthur Soares das Graças</li>
          <li>Geovanna Schlossarek</li>
          <li>Gisely Ribeiro de Melo</li>
          <li>Gustavo Teixeira Lima</li>
          <li>Heloiza Correa Cabral</li>
          <li>Isabella Leite Caetano Alves</li>
        </ul>
      </section>

    </div>
  )
}

export default App