import { useQuery } from "@tanstack/react-query";
import { buscarAnimal, listarAnimais } from "@/services/animais/animais";
import {
  animalDaApi,
  filtrosAnimalParaApi,
  listaAnimaisDaApi,
  type FiltrosAnimal,
} from "@/data/animal";

export function useAnimais(filtros: FiltrosAnimal) {
  return useQuery({
    queryKey: ["animais", filtros],
    queryFn: async () => {
      const resposta = await listarAnimais(filtrosAnimalParaApi(filtros));
      return listaAnimaisDaApi(resposta);
    },
  });
}

export function useAnimal(id: string) {
  return useQuery({
    queryKey: ["animal", id],
    queryFn: async () => animalDaApi(await buscarAnimal(id)),
  });
}