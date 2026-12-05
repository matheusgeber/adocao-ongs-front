"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FormModal from "@/components/FormModal";

type ConfirmDialogProps = {
  title: string;
  triggerText?: string;
  onConfirmar: () => void | Promise<void>;
  textoConfirmar?: string;
  textoEnviando?: string;
  variante?: "default" | "outline" | "destructive";
};

export default function ConfirmDialog({
  title,
  triggerText = "Deletar",
  onConfirmar,
  textoConfirmar = "Confirmar Exclusão",
  textoEnviando = "Excluindo...",
  variante = "destructive",
}: ConfirmDialogProps) {
  const [enviando, setEnviando] = useState(false);

  return (
    <FormModal title={title} triggerText={triggerText} triggerVariant={variante}>
      {(setOpen) => (
        <Button
          variant={variante}
          className="w-full rounded-full"
          disabled={enviando}
          onClick={async () => {
            setEnviando(true);

            try {
              await onConfirmar();
            } finally {
              setEnviando(false);
              setOpen(false);
            }
          }}
        >
          {enviando ? textoEnviando : textoConfirmar}
        </Button>
      )}
    </FormModal>
  );
}