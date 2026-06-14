import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getChamado, deleteChamado } from "../services/api";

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

function DetalhesChamado() {
  const [chamado, setChamado] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    carregarChamado();
  }, [id]);

  const carregarChamado = async () => {
    try {
      const { data } = await getChamado(id);
      setChamado(data);
    } catch (error) {
      console.error("Erro ao carregar chamado:", error);
    }
  };

  const handleDeletar = async () => {
    if (!confirm("Tem certeza que deseja deletar este chamado?")) return;
    try {
      await deleteChamado(id);
      navigate("/");
    } catch (error) {
      console.error("Erro ao deletar chamado:", error);
    }
  };

  if (!chamado) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <p className="text-gray-500">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 hover:text-gray-700"
        >
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Detalhes do Chamado</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6 flex flex-col gap-4">
   
        <div>
          <p className="text-sm text-gray-500">Título</p>
          <p className="text-lg font-semibold text-gray-800">{chamado.titulo}</p>
        </div>

        
        <div>
          <p className="text-sm text-gray-500">Descrição</p>
          <p className="text-gray-700">{chamado.descricao}</p>
        </div>

        
        <div className="flex gap-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Prioridade</p>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${corPrioridade[chamado.prioridade]}`}>
              {chamado.prioridade}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Status</p>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${corStatus[chamado.status]}`}>
              {chamado.status.replace("_", " ")}
            </span>
          </div>
        </div>

     
        <div>
          <p className="text-sm text-gray-500">Responsável</p>
          <p className="text-gray-700">{chamado.responsavel?.nome}</p>
          <p className="text-sm text-gray-400">{chamado.responsavel?.email}</p>
        </div>

       
        <div>
          <p className="text-sm text-gray-500">Aberto em</p>
          <p className="text-gray-700">
            {new Date(chamado.criadoEm).toLocaleString("pt-BR")}
          </p>
        </div>

      
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => navigate(`/chamados/${id}/editar`)}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Editar
          </button>
          <button
            onClick={handleDeletar}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Deletar
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetalhesChamado;