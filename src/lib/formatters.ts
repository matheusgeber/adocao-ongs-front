export function formatarData(data: string | Date | null | undefined): string {
  if (!data) return "-";

  const texto = typeof data === "string" ? data : data.toISOString();
  if (!/^\d{4}-\d{2}-\d{2}/.test(texto)) return "-";

  const [ano, mes, dia] = texto.slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

const portes: Record<string, string> = {
  PEQUENO: "Pequeno",
  MEDIO: "Médio",
  GRANDE: "Grande",
};

const statusAnimal: Record<string, string> = {
  DISPONIVEL: "Disponível",
  EM_PROCESSO: "Em processo",
  ADOTADO: "Adotado",
};

const tiposRegistro: Record<string, string> = {
  VACINA: "Vacina",
  CASTRACAO: "Castração",
  CONSULTA: "Consulta",
};

const perfis: Record<string, string> = {
  ADMIN: "Administrador",
  ONG: "ONG",
  ADOTANTE: "Adotante",
  VOLUNTARIO: "Voluntário",
};

const statusAdocao: Record<string, string> = {
  EM_ANALISE: "Em análise",
  APROVADA: "Aprovada",
  REJEITADA: "Rejeitada",
  CONCLUIDA: "Concluída",
  CANCELADA: "Cancelada",
};

const especies: Record<string, string> = {
  CAO: "Cachorro",
  CACHORRO: "Cachorro",
  GATO: "Gato",
};

const tiposAcompanhamento: Record<string, string> = {
  DIAS_30: "30 dias",
  DIAS_90: "90 dias",
};

const categoriasPergunta: Record<string, string> = {
  ESPACO: "Espaço",
  ROTINA: "Rotina",
  EXPERIENCIA: "Experiência",
};

function traduzir(mapa: Record<string, string>, valor: string | null | undefined): string {
  if (!valor) return "-";

  const chave = valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();

  if (mapa[chave]) return mapa[chave];

  const texto = valor.replace(/_/g, " ").toLowerCase();
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export const formatarPorte = (valor?: string | null) => traduzir(portes, valor);
export const formatarStatusAnimal = (valor?: string | null) => traduzir(statusAnimal, valor);
export const formatarTipoRegistro = (valor?: string | null) => traduzir(tiposRegistro, valor);
export const formatarPerfil = (valor?: string | null) => traduzir(perfis, valor);
export const formatarStatusAdocao = (valor?: string | null) => traduzir(statusAdocao, valor);
export const formatarEspecie = (valor?: string | null) => traduzir(especies, valor);
export const formatarTipoAcompanhamento = (valor?: string | null) =>
  traduzir(tiposAcompanhamento, valor);
export const formatarCategoriaPergunta = (valor?: string | null) =>
  traduzir(categoriasPergunta, valor);