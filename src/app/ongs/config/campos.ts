import type { Campo } from "@/components/FormsBuilder";

// a API só aceita os dígitos, então a validação ignora pontos, barras e traços
// e a tela tira a máscara antes de enviar
export function soDigitos(valor: string) {
  return valor.replace(/\D/g, "");
}

const nome: Campo = {
  nome: "nome",
  rotulo: "Nome",
  tipo: "texto",
  regras: {
    required: "Informe o nome",
    maxLength: { value: 120, message: "Máximo de 120 caracteres" },
  },
};

const telefone: Campo = {
  nome: "telefone",
  rotulo: "Telefone",
  tipo: "texto",
  placeholder: "(21) 98765-4321",
  regras: {
    required: "Informe o telefone",
    validate: (valor: string) =>
      /^\d{10,11}$/.test(soDigitos(valor)) || "O telefone deve ter 10 ou 11 dígitos",
  },
};

const cidade: Campo = {
  nome: "cidade",
  rotulo: "Cidade",
  tipo: "texto",
  regras: { required: "Informe a cidade" },
};

export const camposCriar: Campo[] = [
  nome,
  {
    nome: "cnpj",
    rotulo: "CNPJ",
    tipo: "texto",
    placeholder: "12.345.678/0001-90",
    regras: {
      required: "Informe o CNPJ",
      validate: (valor: string) =>
        /^\d{14}$/.test(soDigitos(valor)) || "O CNPJ deve ter 14 dígitos",
    },
  },
  telefone,
  cidade,
  {
    nome: "email",
    rotulo: "E-mail de acesso",
    tipo: "email",
    regras: {
      required: "Informe o e-mail",
      pattern: { value: /^\S+@\S+\.\S+$/, message: "E-mail inválido" },
    },
  },
  {
    nome: "senha",
    rotulo: "Senha",
    tipo: "senha",
    regras: {
      required: "Informe a senha",
      minLength: { value: 8, message: "A senha deve ter pelo menos 8 caracteres" },
    },
  },
];

export const camposEditar: Campo[] = [nome, telefone, cidade];
