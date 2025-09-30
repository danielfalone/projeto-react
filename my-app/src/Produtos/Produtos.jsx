function Produtos() {
  return (
    <section id="produtos" className="container">
      <h2>Nossos Produtos</h2>
      <div className="produtos-grid">

        <div className="produto-card">
          <img src="https://via.placeholder.com/300x400" alt="Capa do livro Código Limpo" />
          <h3>Código Limpo</h3>
          <p className="preco">R$ 49,99</p>
          <button>Adicionar ao Carrinho</button>
        </div>

        <div className="produto-card">
          <img src="https://via.placeholder.com/300x400" alt="Capa do livro Engenharia de Software" />
          <h3>Engenharia de Software Edição 9</h3>
          <p className="preco">R$ 79,99</p>
          <button>Adicionar ao Carrinho</button>
        </div>
        
        <div className="produto-card">
          <img src="https://via.placeholder.com/300x400" alt="Capa do livro Entendendo Algoritmos" />
          <h3>Entendendo Algoritmos</h3>
          <p className="preco">R$ 59,99</p>
          <button>Adicionar ao Carrinho</button>
        </div>
      </div>
    </section>
  );
}

export default Produtos;
