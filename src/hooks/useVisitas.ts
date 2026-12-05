import { useQuery } from "@tanstack/react-query";
import * as visitasService from "@/services/visitas/visitas.service";
import { toPaginaVisitas, type FiltrosVisita, type ValoresVisita } from "@/data/visita";

export function useVisitas(filtros: FiltrosVisita) {
  const query = useQuery({
    queryKey: ["visitas", filtros],
    queryFn: async () => toPaginaVisitas(await visitasService.listar(filtros)),
  });

  async function agendar(valores: ValoresVisita) {
    await visitasService.agendar(valores);
    await query.refetch();
  }

  async function realizar(id: string, observacao: string) {
    await visitasService.realizar(id, observacao);
    await query.refetch();
  }

  return { ...query, agendar, realizar };
}
