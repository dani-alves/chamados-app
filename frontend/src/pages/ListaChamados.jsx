import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getChamados, deleteChamado } from "../services/api";

// Cores por prioridade
const corPrioridade = {
  alta: "bg-red-100 text-red-700",
  media: "bg-yellow-100 text-yellow-700",
  baixa: "bg-green-100 text-green-700",
};

// Cores por status
const corStatus = {
  aberto: "bg-blue-100 text-blue-700",
  em_andamento: "bg-purple-100 text-purple-700",
  resolvido: "bg-green-100 text-green-700",
  fechado: "bg-gray-100 text-gray-700",
};

function ListaChamados() {
  const [chamados, setChamados] = useState([]);
  const [filtroStatus, setFiltroStatus] = useState("");
  const [filtroPrioridade, setFiltroPrioridade] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    carregarChamados();
  }, []);

  const carregarChamados = async () => {
    try {
      const { data } = await getChamados();
      setChamados(data);
    } catch (error) {
      console.error("Erro ao carregar chamados:", error);
    }
  };

  const handleDeletar = async (id) => {
    if (!confirm("Tem certeza que deseja deletar este chamado?")) return;
    try {
      await deleteChamado(id);
      carregarChamados();
    } catch (error) {
      console.error("Erro ao deletar chamado:", error);
    }
  };

  // Filtra os chamados conforme os filtros selecionados
  const chamadosFiltrados = chamados.filter((c) => {
    if (filtroStatus && c.status !== filtroStatus) return false;
    if (filtroPrioridade && c.prioridade !== filtroPrioridade) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Chamados</h1>
        <button
          onClick={() => navigate("/chamados/novo")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Novo Chamado
        </button>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <select
          value={filtroStatus}
          onChange={(e) => setFiltroStatus(e.target.value)}
          className="border rounded px-3 py-2 text-gray-700"
        >
          <option value="">Todos os status</option>
          <option value="aberto">Aberto</option>
          <option value="em_andamento">Em andamento</option>
          <option value="resolvido">Resolvido</option>
          <option value="fechado">Fechado</option>
        </select>

        <select
          value={filtroPrioridade}
          onChange={(e) => setFiltroPrioridade(e.target.value)}
          className="border rounded px-3 py-2 text-gray-700"
        >
          <option value="">Todas as prioridades</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </select>
      </div>

      {/* Lista */}
      {chamadosFiltrados.length === 0 ? (
        <p className="text-gray-500">Nenhum chamado encontrado.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {chamadosFiltrados.map((chamado) => (
            <div
              key={chamado.id}
              className="bg-white rounded-lg shadow p-4 flex justify-between items-start"
            >
              <div>
                <h2 className="font-semibold text-gray-800">{chamado.titulo}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Responsável: {chamado.responsavel?.nome}
                </p>
                <p className="text-sm text-gray-400">
                  {new Date(chamado.criadoEm).toLocaleString("pt-BR")}
                </p>
                <div className="flex gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${corPrioridade[chamado.prioridade]}`}>
                    {chamado.prioridade}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${corStatus[chamado.status]}`}>
                    {chamado.status.replace("_", " ")}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/chamados/${chamado.id}`)}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Ver
                </button>
                <button
                  onClick={() => navigate(`/chamados/${chamado.id}/editar`)}
                  className="text-yellow-600 hover:underline text-sm"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDeletar(chamado.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Deletar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaChamados;