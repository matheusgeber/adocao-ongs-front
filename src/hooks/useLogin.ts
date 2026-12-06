import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LoginPayload } from "@/services/auth/auth.service";
import { useAuth } from "@/contexts/AuthContext";
import { mensagemDeErro } from "@/lib/erros";

export function useLogin() {
  const router = useRouter();
  const { entrar: entrarNoContexto } = useAuth();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function entrar(dados: LoginPayload) {
    setEnviando(true);
    setErro(null);
    try {
      // pelo AuthContext, para o menu e a RotaProtegida saberem quem entrou
      await entrarNoContexto(dados.email, dados.senha);
      router.push("/");
    } catch (e) {
      // 401 (senha errada) e 423 (conta bloqueada) vêm com a mensagem da API
      setErro(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return { entrar, enviando, erro };
}
