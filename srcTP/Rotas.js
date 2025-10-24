import Home from "./Paginas/Home";
import Sobre from "./Paginas/Sobre";
import Layout from "./Layout";
import Produto from "./Produto";
import ProdutoCreate from "./Produto/create";

import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function Rotas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="produto" element={<Produto />} />
          <Route path="produto/create" element={<ProdutoCreate />} />

          <Route path="*" element={<h1>Inexistente</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
