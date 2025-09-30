import './Noticias.css';

function Noticias() {
  return (
    <section id="noticias" className="container">
      <h2>Últimas Notícias</h2>
      <div className="noticias-grid">

        <article className="noticia-item">
          <h3>Título da Notícia Importante</h3>
          <p className="data">16 de setembro de 2025</p>
          <p>Um breve resumo sobre o que aconteceu nesta notícia. O objetivo é atrair o leitor para clicar e saber mais...</p>
          <a href="#">Ler Mais &rarr;</a>
        </article>

        <article className="noticia-item">
          <h3>Outro Acontecimento Relevante</h3>
          <p className="data">15 de setembro de 2025</p>
          <p>Um breve resumo sobre o que aconteceu nesta notícia. O objetivo é atrair o leitor para clicar e saber mais...</p>
          <a href="#">Ler Mais &rarr;</a>
        </article>

      </div>
    </section>
  );
}

export default Noticias;