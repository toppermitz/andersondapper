# Anderson Dapper

Site pessoal em [andersondapper.com.br](https://andersondapper.com.br).

Next.js, Tailwind CSS e TypeScript. O deploy é na Vercel. O domínio `andersondapper.dev` redireciona para `andersondapper.com.br`.

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

Abra http://localhost:3000.

## Minha história

Os textos e os tempos de início dos oito episódios ficam em `src/lib/copy.ts`.
Cada ano indica o início de um capítulo. O último começa com a equipe web em
2023 e chega à migração do sistema em julho de 2026.

O player usa o vídeo `public/media/minha-historia.mp4` e as legendas
`public/media/minha-historia.vtt`. Ao reeditar o vídeo, confira os tempos em
segundos no campo `start`, os capítulos do MP4 e a duração exibida na capa.
O arquivo `public/media/trilha.mp3` toca só quando o visitante ativa o som.
O filme já inclui a voz, a trilha e os efeitos.

As duas ilustrações da mesa em `public/img/pixel` têm o mesmo enquadramento
de 1536 × 1024. Os efeitos de `Desk.tsx` usam essas coordenadas.

## Verificação

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```
