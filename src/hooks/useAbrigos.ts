import { useQuery } from "@tanstack/react-query";
import { buscarAbrigo, listarAbrigos } from "@/services/abrigos";
import { filtrosAbrigoParaApi, type FiltrosAbrigo } from "@/data/abrigo";

export function useAbrigos(filtros: FiltrosAbrigo) {
  return useQuery({
    queryKey: ["abrigos", filtros],
    queryFn: () => listarAbrigos(filtrosAbrigoParaApi(filtros)),
  });
}

export function useAbrigo(id: string) {
  return useQuery({
    queryKey: ["abrigo", id],
    queryFn: () => buscarAbrigo(id),
  });
}