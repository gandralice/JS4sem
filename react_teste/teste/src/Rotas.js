import Home from "./paginas/Home";
import Sobre from "./paginas/Sobre";
import Layout from "./paginas/Layout";

import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function Rotas() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="*" element={<h1>Inexistente</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
