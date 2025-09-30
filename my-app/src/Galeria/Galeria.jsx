import './Galeria.css'

function Galeria() {
  return (
    <section id="galeria" className="container">
      <h2>Galeria</h2>
      <div className="galeria-grid">
        <div className="galeria-item">
          <img src="https://via.placeholder.com/300" alt="Descrição da Imagem 1" />
        </div>
        <div className="galeria-item">
          <img src="https://via.placeholder.com/300" alt="Descrição da Imagem 2" />
        </div>
        <div className="galeria-item">
          <img src="https://via.placeholder.com/300" alt="Descrição da Imagem 3" />
        </div>
      </div>
    </section>
  );
}

export default Galeria;