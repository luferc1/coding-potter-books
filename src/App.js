import { useState } from 'react';
import './App.css';
import BookList from './components/BookList';
import BookCard from './components/BookCard';

function App() {
  const [livros, setLivros] = useState([]);
  const [livroEscolhido, setLivroEscolhido] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  async function buscarLivros() {
    setCarregando(true);
    setErro(false);
    try {
      const resposta = await fetch('https://potterapi-fedeperin.vercel.app/pt/books');
      if (!resposta.ok) throw new Error('Falha na requisição');
      const dados = await resposta.json();
      setLivros(dados);
    } catch (e) {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="app">
      <h1>Catálogo de Livros da Saga Harry Potter</h1>
      <button onClick={buscarLivros} disabled={carregando}>Buscar Livros:</button>

      {carregando && <p>Buscando livros...</p>}
      {erro && (
        <div className="erro">
          <p>Não foi possível buscar os livros.</p>
          <button onClick={buscarLivros}>Tentar novamente</button>
        </div>
      )}

      <div className="conteudo">
        <BookList livros={livros} onSelecionar={setLivroEscolhido} />
        {livroEscolhido && (
          <BookCard livro={livroEscolhido} onFechar={() => setLivroEscolhido(null)} />
        )}
      </div>
    </main>
  );
}

export default App;