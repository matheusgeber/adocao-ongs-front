"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { isAuthenticated, removeToken, setToken } from "@/lib/auth";
import { login, logout, me } from "@/services/auth/auth.service";
import type { UsuarioApi } from "@/data/usuario";

type AuthContextType = {
  usuario: UsuarioApi | null;
  carregando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
};

const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioApi | null>(null);
  const [carregando, setCarregando] = useState(true);

  // ao abrir o site: se já tem token, busca quem está logado
  useEffect(() => {
    async function carregarUsuario() {
      if (isAuthenticated()) {
        try {
          setUsuario(await me());
        } catch {
          removeToken();
        }
      }
      setCarregando(false);
    }
    carregarUsuario();
  }, []);

  async function entrar(email: string, senha: string) {
    const { accessToken } = await login({ email, senha });
    setToken(accessToken);
    setUsuario(await me());
  }

  async function sair() {
    try {
      await logout();
    } finally {
      // mesmo se a API falhar, o usuário sai do front
      removeToken();
      setUsuario(null);
    }
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

const nadaParaOuvir = () => () => {};

export function useAuth() {
  const auth = useContext(AuthContext);
  // no servidor o usuário nunca está carregado (o /auth/me roda só no navegador). Se o /me
  // responder antes de o React terminar de hidratar o layout, a tela montaria com o usuário
  // e o HTML do servidor sem ele, dando erro de hidratação. Até hidratar, devolve o mesmo
  // que o servidor viu.
  const hidratado = useSyncExternalStore(nadaParaOuvir, () => true, () => false);
  if (!hidratado) return { ...auth, usuario: null, carregando: true };
  return auth;
}
