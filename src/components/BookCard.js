function BookCard({ livro, onFechar }) {
  return (
    <article className="card">
      <button className="fechar" onClick={onFechar}>Fechar</button>
      <img src={livro.cover} alt={`Capa de ${livro.title}`} />
      <h2>{livro.title}</h2>
      <p><strong>Ano:</strong> {livro.releaseDate.slice(-4)}</p>
      <p>{livro.description}</p>
      {livro.pages && <p><strong>Páginas:</strong> {livro.pages}</p>}
    </article>
  );
}

export default BookCard;