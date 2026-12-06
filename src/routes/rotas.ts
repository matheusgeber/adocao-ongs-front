import {
  Building2,
  CalendarCheck,
  ClipboardList,
  ClipboardPen,
  HeartHandshake,
  LayoutDashboard,
  ListChecks,
  MessageCircleQuestion,
  PawPrint,
  Syringe,
  UserCog,
  Users,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { Perfil } from "@/data/usuario";

type ItemMenu = {
  caminho: string;
  nome: string;
  icone: LucideIcon;
  perfis: Perfil[];
};

export const ROTAS_PUBLICAS = ["/login", "/registrar"];

const TODOS: Perfil[] = ["ADMIN", "ONG", "ADOTANTE", "VOLUNTARIO"];

// os perfis seguem os @Roles do GET de cada módulo na API; a ordem segue o design
export const ITENS_MENU: ItemMenu[] = [
  { caminho: "/", nome: "Dashboard", icone: LayoutDashboard, perfis: TODOS },
  { caminho: "/animais", nome: "Animais", icone: PawPrint, perfis: TODOS },
  { caminho: "/abrigos", nome: "Abrigos", icone: Warehouse, perfis: TODOS },
  { caminho: "/registros-saude", nome: "Registros de saúde", icone: Syringe, perfis: ["ADMIN", "ONG", "VOLUNTARIO"] },
  { caminho: "/adotantes", nome: "Adotantes", icone: Users, perfis: ["ADMIN", "ONG"] },
  // o ADOTANTE não lista adoções na API, mas solicita, abre o detalhe e cancela
  { caminho: "/adocoes", nome: "Adoções", icone: HeartHandshake, perfis: ["ADMIN", "ONG", "ADOTANTE"] },
  { caminho: "/visitas", nome: "Visitas", icone: CalendarCheck, perfis: TODOS },
  { caminho: "/acompanhamentos", nome: "Acompanhamentos", icone: ClipboardList, perfis: TODOS },
  { caminho: "/questionarios/responder", nome: "Responder questionário", icone: ClipboardPen, perfis: ["ADOTANTE"] },
  { caminho: "/questionarios", nome: "Questionários", icone: ListChecks, perfis: ["ADMIN", "ONG"] },
  { caminho: "/perguntas", nome: "Perguntas", icone: MessageCircleQuestion, perfis: ["ADMIN"] },
  // a ONG entra em ONGs para editar a própria (editar outra dá 403 na API)
  { caminho: "/ongs", nome: "ONGs", icone: Building2, perfis: ["ADMIN", "ONG"] },
  { caminho: "/usuarios", nome: "Usuários", icone: UserCog, perfis: ["ADMIN"] },
];

export function itensDoPerfil(perfil: Perfil) {
  return ITENS_MENU.filter((item) => item.perfis.includes(perfil));
}
