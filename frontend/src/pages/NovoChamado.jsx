import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createChamado, getResponsaveis, getResponsavelMenorCarga } from "../services/api";

function NovoChamado() {
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    prioridade: "media",
    status: "aberto",
    responsavelId: "",
  });
  const [responsaveis, setResponsaveis] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    carregarResponsaveis();
  }, []);

  const carregarResponsaveis = async () => {
    try {
      const { data } = await getResponsaveis();
      setResponsaveis(data);
    } catch (error) {
      console.error("Erro ao carregar responsáveis:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Preenche automaticamente o responsável com menor carga
  const handleDistribuirAutomatico = async () => {
    try {
      const { data } = await getResponsavelMenorCarga();
      setForm({ ...form, responsavelId: String(data.id) });
    } catch (error) {
      console.error("Erro ao buscar responsável:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCarregando(true);
    try {
      await createChamado({
        ...form,
        responsavelId: parseInt(form.responsavelId),
      });
      navigate("/");
    } catch (error) {
      console.error("Erro ao criar chamado:", error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 hover:text-gray-700"
        >
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Novo Chamado</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 flex flex-col gap-4">
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
          <input
            type="text"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-gray-700"
            placeholder="Ex: Impressora não funciona"
          />
        </div>

        {/* Descrição */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
          <textarea
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border rounded px-3 py-2 text-gray-700"
            placeholder="Descreva o problema..."
          />
        </div>

        {/* Prioridade */}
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

        {/* Status */}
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

        {/* Responsável */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Responsável</label>
          <div className="flex gap-2">
            <select
              name="responsavelId"
              value={form.responsavelId}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 text-gray-700"
            >
              <option value="">Selecione um responsável</option>
              {responsaveis.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.nome}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleDistribuirAutomatico}
              className="bg-gray-100 text-gray-700 px-3 py-2 rounded hover:bg-gray-200 text-sm whitespace-nowrap"
            >
              Auto
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Clique em "Auto" para atribuir ao responsável com menor carga.
          </p>
        </div>

        {/* Botão */}
        <button
          type="submit"
          disabled={carregando}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {carregando ? "Salvando..." : "Criar Chamado"}
        </button>
      </form>
    </div>
  );
}

export default NovoChamado;