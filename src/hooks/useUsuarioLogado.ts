import { useQuery } from "@tanstack/react-query";
import { me } from "@/services/auth/auth.service";
import { toUsuario } from "@/data/usuario";

export function useUsuarioLogado() {
    return useQuery({
        queryKey: ["usuario-logado"],
        queryFn: async () => toUsuario(await me()),
        staleTime: 5 * 60 * 1000,
    });
}