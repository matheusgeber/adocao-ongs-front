import ListaRegistrosSaude from "@/components/ListaRegistrosSaude";
import TituloPagina from "@/components/TituloPagina";

export default function RegistrosSaudePage() {
  return (
    <div>
      <TituloPagina>Registros de saúde</TituloPagina>
      <ListaRegistrosSaude />
    </div>
  );
}