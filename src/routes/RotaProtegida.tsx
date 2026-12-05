"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import FeedbackState from "@/components/FeedbackState";
import { useAuth } from "@/contexts/AuthContext";
import type { Perfil } from "@/data/usuario";

type Props = {
  children: React.ReactNode;
  perfis?: Perfil[];
};

export default function RotaProtegida({ children, perfis }: Props) {
  const router = useRouter();
  const { usuario, carregando } = useAuth();

  useEffect(() => {
    if (!carregando && !usuario) {
      router.push("/login");
    }
  }, [carregando, usuario, router]);

  if (carregando) return <FeedbackState tipo="carregando" />;
  if (!usuario) return null;

  if (perfis && !perfis.includes(usuario.perfil)) {
    return (
      <FeedbackState
        tipo="erro"
        titulo="Sem permissão"
        mensagem="Você não tem permissão para acessar esta página."
      />
    );
  }

  return children;
}
