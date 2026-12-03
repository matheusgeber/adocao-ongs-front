import {
  Building2,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  House,
  PawPrint,
  UserCog,
  Users,
  Warehouse,
} from "lucide-react";

export type Perfil = "ADMIN" | "ONG" | "ADOTANTE" | "VOLUNTARIO";

export const ROTAS_PUBLICAS = ["/login", "/registrar"];

const TODOS: Perfil[] = ["ADMIN", "ONG", "ADOTANTE", "VOLUNTARIO"];

// os perfis seguem os @Roles do GET de cada módulo na API
export const ITENS_MENU = [
  { caminho: "/", nome: "Início", icone: House, perfis: TODOS },
  { caminho: "/animais", nome: "Animais", icone: PawPrint, perfis: TODOS },
  { caminho: "/abrigos", nome: "Abrigos", icone: Warehouse, perfis: TODOS },
  { caminho: "/ongs", nome: "ONGs", icone: Building2, perfis: TODOS },
  { caminho: "/adotantes", nome: "Adotantes", icone: Users, perfis: ["ADMIN", "ONG"] },
  { caminho: "/adocoes", nome: "Adoções", icone: HeartHandshake, perfis: ["ADMIN", "ONG"] },
  { caminho: "/visitas", nome: "Visitas", icone: CalendarCheck, perfis: TODOS },
  { caminho: "/acompanhamentos", nome: "Acompanhamentos", icone: ClipboardList, perfis: TODOS },
  { caminho: "/usuarios", nome: "Usuários", icone: UserCog, perfis: ["ADMIN"] },
];

export function itensDoPerfil(perfil: Perfil) {
  return ITENS_MENU.filter((item) => item.perfis.includes(perfil));
}
