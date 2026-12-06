import { useState } from "react";
import { useRouter } from "next/navigation";
import { registrar as registrarNaApi, type LoginPayload } from "@/services/auth/auth.service";
import { useAuth } from "@/contexts/AuthContext";
import { mensagemDeErro } from "@/lib/erros";

// a API cria a conta sempre como ADOTANTE; depois do cadastro já entra direto
export function useRegistrar() {
  const router = useRouter();
  const { entrar } = useAuth();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function registrar(dados: LoginPayload) {
    setEnviando(true);
    setErro(null);
    try {
      await registrarNaApi(dados);
      await entrar(dados.email, dados.senha);
      router.push("/");
    } catch (e) {
      // 409 quando o e-mail já está cadastrado
      setErro(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return { registrar, enviando, erro };
}
