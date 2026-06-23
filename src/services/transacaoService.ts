import api from "./api";

export const listarTransacoes = async () => {
  const response = await api.get("/api/transacao/listarTransacoes");
  return response.data;
};
export async function editarTransacao(transacao: any) {
  const response = await api.put(
    "/api/transacao/editarTransacao",
    transacao
  );

  return response.data;
}
export async function excluirTransacao(id: number) {
  await api.delete(`/api/transacao/apagarTransacao/${id}`);
}
export const adicionarTransacao = async (transacao: any) => {
  const response = await api.post(
    "/api/transacao/adicionarTransacao",
    transacao
  );

  return response.data;

  
};