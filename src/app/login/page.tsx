"use client";

import { PawPrint } from "lucide-react";
<<<<<<< HEAD
import FormBuilder, { type Campo } from "@/components/FormBuilder";
=======
import FormBuilder, { type Campo } from "@/components/FormsBuilder";
>>>>>>> origin/main
import { useLogin } from "@/hooks/useLogin";
import { lilita } from "@/lib/fontes";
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
<<<<<<< HEAD
    <div className="flex min-h-screen items-center justify-center bg-[#2b357d] p-4">
      <div className="w-full max-w-sm rounded-[20px] bg-white p-8 shadow-md">
        <div className="mb-6 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f5e50f]">
            <PawPrint className="h-7 w-7 text-[#2b357d]" />
          </div>
          <h1 className={`${lilita.className} text-3xl text-[#2b357d]`}>Adoção ONGs</h1>
          <p className="text-sm text-slate-500">Entre com sua conta</p>
        </div>

        <FormBuilder
          campos={campos}
          onEnviar={(valores) => entrar(valores as LoginPayload)}
          enviando={enviando}
          erroApi={erro}
          textoBotao="Entrar"
        />
=======
    <div className="flex h-full items-center justify-center bg-[#2b357d] px-6 py-16">
      <div className="grid w-full max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e50f]">
            <PawPrint className="h-10 w-10 text-[#2b357d]" />
          </div>
          <h1 className={`${lilita.className} text-5xl text-[#f5e50f] md:text-6xl`}>
            Adoção ONGs
          </h1>
          <p className="max-w-sm text-lg text-[#c9cef5]">
            Animais, abrigos, adotantes e adoções da sua ONG num lugar só.
          </p>
        </div>

        <div className="w-full max-w-md justify-self-center rounded-[20px] bg-white p-8 shadow-md">
          <div className="mb-6 text-center">
            <h2 className={`${lilita.className} text-3xl text-[#2b357d]`}>Entrar</h2>
            <p className="text-sm text-slate-500">Acesse sua conta</p>
          </div>

          <FormBuilder
            campos={campos}
            onEnviar={(valores) => entrar(valores as LoginPayload)}
            enviando={enviando}
            erroApi={erro}
            textoBotao="Entrar"
          />
        </div>
>>>>>>> origin/main
      </div>
    </div>
  );
}
