import { useQuery } from "@tanstack/react-query";
import { filtrosAnimalParaApi } from "@/data/animal";
import type { UsuarioApi } from "@/data/usuario";
import * as adocoesService from "@/services/adocoes/adocoes.service";
import { listarAnimais } from "@/services/animais/animais";
import * as visitasService from "@/services/visitas/visitas.service";

// os cards do dashboard só precisam do total, então cada lista é pedida com limit=1
export function useResumo(usuario: UsuarioApi | null, ongId?: string) {
  const animais = useQuery({
    queryKey: ["resumo", "animais", ongId],
    queryFn: async () => {
      const filtros = filtrosAnimalParaApi({
        status: "DISPONIVEL",
        limit: 1,
        ongId,
      });
      return (await listarAnimais(filtros)).total;
    },
    enabled: !!usuario,
  });

  const adocoes = useQuery({
    queryKey: ["resumo", "adocoes"],
    queryFn: async () => (await adocoesService.listar({ status: "EM_ANALISE", limit: 1 })).total,
    // a API só deixa ADMIN e ONG listarem adoções
    enabled: usuario?.perfil === "ADMIN" || usuario?.perfil === "ONG",
  });

  const visitas = useQuery({
    queryKey: ["resumo", "visitas"],
    queryFn: async () => (await visitasService.listar({ status: "AGENDADA", limit: 1 })).total,
    enabled: !!usuario,
  });

  return { animais: animais.data, adocoes: adocoes.data, visitas: visitas.data };
}
