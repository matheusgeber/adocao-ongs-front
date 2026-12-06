"use client";

import Link from "next/link";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import PainelAcesso from "@/components/PainelAcesso";
import { useLogin } from "@/hooks/useLogin";
import type { LoginPayload } from "@/services/auth/auth.service";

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
    regras: { required: "Informe a senha" },
  },
];

export default function LoginPage() {
  const { entrar, enviando, erro } = useLogin();

  return (
    <PainelAcesso titulo="Entrar" subtitulo="Acesse sua conta">
      <FormBuilder
        campos={campos}
        onEnviar={(valores) => entrar(valores as LoginPayload)}
        enviando={enviando}
        erroApi={erro}
        textoBotao="Entrar"
      />

      <p className="mt-4 text-center text-sm text-slate-500">
        Não tem conta?{" "}
        <Link href="/registrar" className="font-bold text-[#2b357d] hover:underline">
          Registrar
        </Link>
      </p>
    </PainelAcesso>
  );
}
