import { useQuery } from "@tanstack/react-query";
import * as adocoesService from "@/services/adocoes/adocoes.service";
import { toPaginaAdocoes, type FiltrosAdocao } from "@/data/adocao";

export function useAdocoes(filtros: FiltrosAdocao) {
  const query = useQuery({
    queryKey: ["adocoes", filtros],
    queryFn: async () => toPaginaAdocoes(await adocoesService.listar(filtros)),
  });

  async function solicitar(animalId: string) {
    await adocoesService.solicitar(animalId);
    await query.refetch();
  }

  return { ...query, solicitar };
}

export function useAdocao(id: string) {
  const query = useQuery({
    queryKey: ["adocao", id],
    queryFn: () => adocoesService.buscar(id),
    enabled: !!id,
  });

  async function aprovar() {
    await adocoesService.aprovar(id);
    await query.refetch();
  }

  async function rejeitar() {
    await adocoesService.rejeitar(id);
    await query.refetch();
  }

  async function concluir() {
    await adocoesService.concluir(id);
    await query.refetch();
  }

  async function cancelar() {
    await adocoesService.cancelar(id);
    await query.refetch();
  }

  return { ...query, aprovar, rejeitar, concluir, cancelar };
}
