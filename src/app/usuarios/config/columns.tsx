import type { Coluna } from "@/components/DataTable";
import type { Usuario } from "@/data/usuario";

export const columns: Coluna<Usuario>[] = [
  { key: "email", header: "E-mail" },
  { key: "perfilLabel", header: "Perfil" },
  { key: "status", header: "Status" },
  { key: "criadoEm", header: "Criado em" },
];
