import { useQuery } from "@tanstack/react-query";
import { listarRegistrosSaude } from "@/services/registros-saude/registros-saude";
import {
  filtrosRegistroParaApi,
  listaRegistrosDaApi,
  type FiltrosRegistro,
} from "@/data/registro-saude";

export function useRegistrosSaude(filtros: FiltrosRegistro) {
  return useQuery({
    queryKey: ["registros-saude", filtros],
    queryFn: async () => {
      const resposta = await listarRegistrosSaude(filtrosRegistroParaApi(filtros));
      return listaRegistrosDaApi(resposta);
    },
  });
}