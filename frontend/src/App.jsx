import { Routes, Route } from "react-router-dom";
import ListaChamados from "./pages/ListaChamados";
import NovoChamado from "./pages/NovoChamado";
import DetalhesChamado from "./pages/DetalhesChamado";
import EditarChamado from "./pages/EditarChamado";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<ListaChamados />} />
        <Route path="/chamados/novo" element={<NovoChamado />} />
        <Route path="/chamados/:id" element={<DetalhesChamado />} />
        <Route path="/chamados/:id/editar" element={<EditarChamado />} />
      </Routes>
    </div>
  );
}

export default App;