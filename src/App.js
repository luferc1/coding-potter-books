import { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  async function Buscar_livros() {
  const api = await fetch ('https://potterapi-fedeperin.vercel.app/pt/books')
  const retornoApi = await api.json();
  setLivros(retornoApi)
} 
  const [livros, setLivros] = useState([]);
  const [livroEscolhido, setLivroEscolhido] = useState(null)
  return (
    <>
    <h1>Catálogo de Livros da Saga Harry Potter</h1>
    <button onClick={() => Buscar_livros()} > Buscar Livros:</button>
    <ul>
      {livros.map((livro) => <li onClick={() => setLivroEscolhido(livro)} key = {livro.index}> {livro.title};{livro.releaseDate.slice(-4)} </li>)}
    </ul>
    <p>{livroEscolhido ? livroEscolhido.title : 'nenhum'}</p>
    <p>{livroEscolhido ? livroEscolhido.releaseDate.slice(-4) : 'nenhum'}</p>
    <p>{livroEscolhido ? livroEscolhido.description : 'nenhum'}</p>
    <p>{livroEscolhido ? livroEscolhido.pages : 'nenhum'}</p>
    <img src= {livroEscolhido.cover} ></img>
    </>
  );
}

export default App;
