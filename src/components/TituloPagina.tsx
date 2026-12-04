import type { ReactNode } from "react";

export default function TituloPagina({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4">
      <h1 className="font-['Lilita_One'] text-4xl text-[#2b357d]">{children}</h1>
      <div className="mt-1 h-1 w-10 rounded-full bg-[#f5e50f]" />
    </div>
  );
}