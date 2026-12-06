"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import FormModal from "@/components/FormModal";

type ConfirmDialogProps = {
  title: string;
  triggerText?: string;
  textoConfirmar?: string;
  variante?: "destructive" | "default";
  onConfirmar: () => void | Promise<void>;
};

export default function ConfirmDialog({
  title,
  triggerText = "Deletar",
  textoConfirmar = "Confirmar Exclusão",
  variante = "destructive",
  onConfirmar,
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
            await onConfirmar();
            setEnviando(false);
            setOpen(false);
          }}
        >
          {enviando ? "Enviando..." : textoConfirmar}
        </Button>
      )}
    </FormModal>
  );
}