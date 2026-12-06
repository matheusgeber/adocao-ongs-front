import { useQuery } from "@tanstack/react-query";
import * as adocoesService from "@/services/adocoes/adocoes.service";
import { listarAnimais } from "@/services/animais/animais";
import { toPaginaAdocoes, type FiltrosAdocao } from "@/data/adocao";
import { filtrosAnimalParaApi, listaAnimaisDaApi } from "@/data/animal";

export function useAdocoes(filtros: FiltrosAdocao) {
  const query = useQuery({
    queryKey: ["adocoes", filtros],
    queryFn: async () => toPaginaAdocoes(await adocoesService.listar(filtros)),
  });

  return query;
}

// usado pelo ADOTANTE, que não pode listar adoções: só os animais disponíveis e o solicitar
export function useSolicitacao() {
  const query = useQuery({
    queryKey: ["animais", "disponiveis"],
    // shortcut: pega até 100 animais disponíveis, sem paginação no formulário
    queryFn: async () =>
      listaAnimaisDaApi(
        await listarAnimais(filtrosAnimalParaApi({ status: "DISPONIVEL", limit: 100 }))
      ),
  });

  async function solicitar(animalId: string) {
    const adocao = await adocoesService.solicitar(animalId);
    await query.refetch();
    return adocao;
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
