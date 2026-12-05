import { useQuery } from "@tanstack/react-query";
import * as acompanhamentosService from "@/services/acompanhamentos/acompanhamentos.service";
import {
  toPaginaAcompanhamentos,
  type FiltrosAcompanhamento,
  type ValoresAcompanhamento,
} from "@/data/acompanhamento";

export function useAcompanhamentos(filtros: FiltrosAcompanhamento) {
  const query = useQuery({
    queryKey: ["acompanhamentos", filtros],
    queryFn: async () =>
      toPaginaAcompanhamentos(await acompanhamentosService.listar(filtros)),
  });

  async function criar(valores: ValoresAcompanhamento) {
    await acompanhamentosService.criar(valores);
    await query.refetch();
  }

  async function registrar(id: string, observacao: string) {
    await acompanhamentosService.registrar(id, observacao);
    await query.refetch();
  }

  async function excluir(id: string) {
    await acompanhamentosService.excluir(id);
    await query.refetch();
  }

  return { ...query, criar, registrar, excluir };
}
