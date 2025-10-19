import Produto from "./Produto";

function App() {
  const meusProdutos = [
    { cod: 10, preco: 100 },
    { cod: 11, preco: 200 },
    { cod: 12, preco: 300 },
  ];

  return (
    <div className="App">
      <Produto colecao={meusProdutos} />
    </div>
  );
}

export default App;
