import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, type LoginPayload } from "@/services/auth/auth.service";
import { setToken } from "@/lib/auth";
import { mensagemDeErro } from "@/lib/erros";

export function useLogin() {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function entrar(dados: LoginPayload) {
    setEnviando(true);
    setErro(null);
    try {
      const { accessToken } = await login(dados);
      setToken(accessToken);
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
