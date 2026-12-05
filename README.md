# Front-end de adoção de animais com ONGs

Trabalho da P2 de Programação Web (CEFET/RJ). Front-end em Next.js que consome a API da P1
([adocao-ongs-api](https://github.com/matheusgeber/adocao-ongs-api)) para ONGs, abrigos, animais, adotantes,
questionários, adoções, visitas e acompanhamentos pós-adoção.

## Como rodar

Precisa de Node 24 e da API da P1 rodando em http://localhost:3000 (o README dela explica como subir o banco e
rodar os seeds). A API só libera o CORS para http://localhost:3001, por isso o front roda nessa porta.

```bash
npm install
cp .env.example .env.local
npm run dev
```

O `.env.local` só tem o `NEXT_PUBLIC_API_URL`, que aponta para a API. Sem ele as requisições vão para o
próprio Next e o login não funciona. Depois é só abrir http://localhost:3001.

## Usuários do seed

Os seeds da API criam usuários de cada perfil, todos com a senha `Senha@123`:

| Perfil | E-mail |
|---|---|
| ADMIN | admin@adocao.local |
| ONG | ong@adocao.local (ONG Patas Amigas, Rio de Janeiro) |
| ONG | ong2@adocao.local (ONG Focinhos do Bem, Niterói) |
| VOLUNTARIO | voluntario@adocao.local (vinculado à Patas Amigas) |
| ADOTANTE | ana@adocao.local, bruno@adocao.local, carla@adocao.local |

O menu muda conforme o perfil. Usuários e ONGs, por exemplo, só aparecem para o ADMIN.

## Autenticação

No login, o `accessToken` fica guardado num cookie e o axios (`src/lib/api.ts`) manda ele no cabeçalho
`Authorization` de toda requisição. Se a API responder 401, o token é apagado e o usuário volta para o login.
O front não usa o `refreshToken`, então quando o `accessToken` vence (15 minutos) é preciso entrar de novo.

As telas passam pela `RotaProtegida`: sem login vão para `/login`, e com um perfil sem permissão mostram
"Sem permissão".

## Organização

As telas ficam em `src/app` e só juntam componentes e hooks. Os componentes (`src/components`) recebem tudo por
props e não chamam a API; quem chama a API são os `services`, e os hooks usam o React Query em cima deles. Em
`src/data` ficam os tipos e a conversão do que a API devolve para o que a tela mostra. A pasta
`src/components/ui` é do shadcn.

## Comandos

- `npm run dev` sobe o front na porta 3001
- `npm run build` gera o build de produção
- `npm run start` roda o build
- `npm run lint` roda o ESLint

## Integrantes

- Joel Junior
- Daniel Rangel
- Matheus Geber
- Daniel Rodrigues
