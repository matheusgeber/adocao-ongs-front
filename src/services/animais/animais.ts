import { api } from "@/services/api";
import type {
  AnimalApi,
  AnimalParaApi,
  AnimalParaApiEdicao,
  FiltrosAnimalApi,
  ListaAnimaisApi,
} from "@/data/animal";

export async function listarAnimais(filtros?: FiltrosAnimalApi) {
  const resposta = await api.get<ListaAnimaisApi>("/animais", { params: filtros });
  return resposta.data;
}

export async function buscarAnimal(id: string) {
  const resposta = await api.get<AnimalApi>(`/animais/${id}`);
  return resposta.data;
}

export async function criarAnimal(dados: AnimalParaApi) {
  const resposta = await api.post<AnimalApi>("/animais", dados);
  return resposta.data;
}

export async function atualizarAnimal(id: string, dados: AnimalParaApiEdicao) {
  const resposta = await api.patch<AnimalApi>(`/animais/${id}`, dados);
  return resposta.data;
}

export async function transferirAnimal(id: string, abrigoId: string) {
  const resposta = await api.patch<AnimalApi>(`/animais/${id}/transferir`, { abrigoId });
  return resposta.data;
}

export async function excluirAnimal(id: string) {
  await api.delete(`/animais/${id}`);
}