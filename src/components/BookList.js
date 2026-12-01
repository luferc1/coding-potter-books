function BookList({ livros, onSelecionar }) {
  return (
    <ul className="lista">
      {livros.map((livro) => (
        <li key={livro.index}>
          <button className="item" onClick={() => onSelecionar(livro)}>
            {livro.title} ({livro.releaseDate.slice(-4)})
          </button>
        </li>
      ))}
    </ul>
  );
}

export default BookList;