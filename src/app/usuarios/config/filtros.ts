import type { FiltroConfig } from "@/components/FilterBar";
import { perfilLabels, type Perfil } from "@/data/usuario";

export const filtros: FiltroConfig[] = [
  {
    nome: "perfil",
    rotulo: "Perfil",
    tipo: "opcoes",
    opcoes: Object.entries(perfilLabels).map(([valor, rotulo]) => ({ valor, rotulo })),
  },
  {
    nome: "ativo",
    rotulo: "Status",
    tipo: "opcoes",
    opcoes: [
      { valor: "true", rotulo: "Ativo" },
      { valor: "false", rotulo: "Inativo" },
    ],
  },
];

export type FiltrosUsuarios = {
  perfil: string;
  ativo: string;
};

// a URL guarda tudo como texto; a API espera o enum do perfil e um booleano
export function paraParams(valores: FiltrosUsuarios) {
  return {
    perfil: (valores.perfil || undefined) as Perfil | undefined,
    ativo: valores.ativo ? valores.ativo === "true" : undefined,
  };
}
