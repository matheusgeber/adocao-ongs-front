import { useQuery } from "@tanstack/react-query";
import { buscarAbrigo, listarAbrigos } from "@/services/abrigos/abrigos";
import {
  filtrosAbrigoParaApi,
  type AbrigoApi,
  type FiltrosAbrigo,
  type ListaAbrigosApi,
} from "@/data/abrigo";

export function useAbrigos(filtros: FiltrosAbrigo) {
  return useQuery({
    queryKey: ["abrigos", filtros],
    queryFn: async (): Promise<ListaAbrigosApi> => listarAbrigos(filtrosAbrigoParaApi(filtros)),
  });
}

export function useAbrigo(id: string) {
  return useQuery({
    queryKey: ["abrigo", id],
    queryFn: async (): Promise<AbrigoApi> => buscarAbrigo(id),
  });
}