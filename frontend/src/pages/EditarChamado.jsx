import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getChamado, updateChamado, getResponsaveis } from "../services/api";

function EditarChamado() {
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    prioridade: "media",
    status: "aberto",
    responsavelId: "",
  });
  const [responsaveis, setResponsaveis] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    carregarDados();
  }, [id]);

  const carregarDados = async () => {
    try {
      const [chamadoRes, responsaveisRes] = await Promise.all([
        getChamado(id),
        getResponsaveis(),
      ]);

      const chamado = chamadoRes.data;

      setForm({
        titulo: chamado.titulo,
        descricao: chamado.descricao,
        prioridade: chamado.prioridade,
        status: chamado.status,
        responsavelId: String(chamado.responsavelId),
      });

      setResponsaveis(responsaveisRes.data);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCarregando(true);
    try {
      await updateChamado(id, {
        ...form,
        responsavelId: parseInt(form.responsavelId),
      });
      navigate(`/chamados/${id}`);
    } catch (error) {
      console.error("Erro ao editar chamado:", error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(`/chamados/${id}`)}
          className="text-gray-500 hover:text-gray-700"
        >
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Editar Chamado</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 flex flex-col gap-4">
       
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
          <input
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-700"
          />
        </div>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
          <textarea
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border rounded px-3 py-2 text-gray-700"
          />
        </div>

       
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Prioridade</label>
          <select
            name="prioridade"
            value={form.prioridade}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 text-gray-700"
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </div>

       
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 text-gray-700"
          >
            <option value="aberto">Aberto</option>
            <option value="em_andamento">Em andamento</option>
            <option value="resolvido">Resolvido</option>
            <option value="fechado">Fechado</option>
          </select>
        </div>


        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Responsável</label>
          <select
            name="responsavelId"
            value={form.responsavelId}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-700"
          >
            {responsaveis.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nome}
              </option>
            ))}
          </select>
        </div>

    
        <button
          type="submit"
          disabled={carregando}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {carregando ? "Salvando..." : "Salvar Alterações"}
        </button>
      </form>
    </div>
  );
}

export default EditarChamado;