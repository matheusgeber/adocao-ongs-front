"use client";

import Link from "next/link";
import type { FieldValues } from "react-hook-form";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import PainelAcesso from "@/components/PainelAcesso";
import { useRegistrar } from "@/hooks/useRegistrar";

const campos: Campo[] = [
  {
    nome: "email",
    rotulo: "E-mail",
    tipo: "email",
    placeholder: "seu@email.com",
    regras: {
      required: "Informe o e-mail",
      pattern: { value: /^\S+@\S+\.\S+$/, message: "E-mail inválido" },
    },
  },
  {
    nome: "senha",
    rotulo: "Senha",
    tipo: "senha",
    placeholder: "••••••••",
    regras: {
      required: "Informe a senha",
      minLength: { value: 8, message: "A senha deve ter pelo menos 8 caracteres" },
    },
  },
  {
    nome: "confirmarSenha",
    rotulo: "Confirmar senha",
    tipo: "senha",
    placeholder: "••••••••",
    regras: {
      required: "Repita a senha",
      validate: (valor: string, valores: FieldValues) =>
        valor === valores.senha || "As senhas não são iguais",
    },
  },
];

export default function RegistrarPage() {
  const { registrar, enviando, erro } = useRegistrar();

  return (
    <PainelAcesso titulo="Criar conta" subtitulo="Cadastre-se para adotar">
      <FormBuilder
        campos={campos}
        onEnviar={(valores) => registrar({ email: valores.email, senha: valores.senha })}
        enviando={enviando}
        erroApi={erro}
        textoBotao="Registrar"
      />

      <p className="mt-4 text-center text-sm text-slate-500">
        Já tem conta?{" "}
        <Link href="/login" className="font-bold text-[#2b357d] hover:underline">
          Entrar
        </Link>
      </p>
    </PainelAcesso>
  );
}
