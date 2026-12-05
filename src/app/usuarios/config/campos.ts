import type { FieldValues } from "react-hook-form";
import type { Campo, OpcaoCampo } from "@/components/FormsBuilder";

const regraEmail = {
  required: "Informe o e-mail",
  pattern: { value: /^\S+@\S+\.\S+$/, message: "E-mail inválido" },
};

// usuários de ONG são criados junto com a ONG, por isso não aparecem aqui
const perfis: OpcaoCampo[] = [
  { valor: "ADMIN", rotulo: "Administrador" },
  { valor: "VOLUNTARIO", rotulo: "Voluntário" },
  { valor: "ADOTANTE", rotulo: "Adotante" },
];

function campoOng(ongs: OpcaoCampo[]): Campo {
  return {
    nome: "ongId",
    rotulo: "ONG (só para voluntário)",
    tipo: "radio",
    opcoes: ongs,
    regras: {
      validate: (valor: string, valores: FieldValues) =>
        valores.perfil !== "VOLUNTARIO" || !!valor || "Escolha a ONG do voluntário",
    },
  };
}

export function camposCriar(ongs: OpcaoCampo[]): Campo[] {
  return [
    { nome: "email", rotulo: "E-mail", tipo: "email", regras: regraEmail },
    {
      nome: "senha",
      rotulo: "Senha",
      tipo: "senha",
      regras: {
        required: "Informe a senha",
        minLength: { value: 8, message: "A senha deve ter pelo menos 8 caracteres" },
      },
    },
    {
      nome: "perfil",
      rotulo: "Perfil",
      tipo: "radio",
      opcoes: perfis,
      regras: { required: "Escolha o perfil" },
    },
    campoOng(ongs),
  ];
}

export const camposEditar: Campo[] = [
  { nome: "email", rotulo: "E-mail", tipo: "email", regras: regraEmail },
  {
    nome: "senha",
    rotulo: "Nova senha (deixe em branco para manter)",
    tipo: "senha",
    regras: {
      validate: (valor: string) =>
        !valor || valor.length >= 8 || "A senha deve ter pelo menos 8 caracteres",
    },
  },
];

export function camposPerfil(ongs: OpcaoCampo[]): Campo[] {
  return [
    {
      nome: "perfil",
      rotulo: "Novo perfil",
      tipo: "radio",
      opcoes: perfis,
      regras: { required: "Escolha o perfil" },
    },
    campoOng(ongs),
  ];
}
