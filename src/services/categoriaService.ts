import api from "./api";

export const listarCategorias = async () => {
  const response = await api.get(
    "/api/categoria/listarCategorias"
  );

  return response.data;
};

export const editarCategoria = async (
  categoria: any
) => {

  const response = await api.put(
    "/api/categoria/editarCategoria",
    categoria
  );

  return response.data;
};

export const adicionarCategoria = async (
  categoria: any
) => {

  const response = await api.post(
    "/api/categoria/adicionarCategoria",
    categoria
  );

  return response.data;
};

export const excluirCategoria = async (
  id: number
) => {

  await api.delete(
    `/api/categoria/apagarCategoria/${id}`
  );
};