import { useState } from "react";
import { mensagemDeErro } from "@/lib/erros";

// usado nos formulários e confirmações: controla o "enviando" e guarda a
// mensagem de erro da API (403, 409...) para mostrar na tela
export function useEnvio() {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function enviar(acao: () => Promise<void>) {
    setEnviando(true);
    setErro(null);
    try {
      await acao();
      return true;
    } catch (e) {
      setErro(mensagemDeErro(e));
      return false;
    } finally {
      setEnviando(false);
    }
  }

  function limparErro() {
    setErro(null);
  }

  return { enviar, enviando, erro, limparErro };
}
