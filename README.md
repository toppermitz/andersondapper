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

O clique em **Assistir à série** ou **Ver episódio** carrega o vídeo em HLS
e as legendas de `public/media/minha-historia.vtt`. A qualidade se adapta
entre 360p, 480p e 720p. Cada episódio começa com dois segmentos de 1,5 s
e os demais têm até dois segundos. O navegador usa HLS nativo ou carrega o
hls.js sob demanda. O MP4 continua disponível se o streaming falhar ou se
o visitante desativar o JavaScript.

Para atualizar a série, substitua `public/media/minha-historia.mp4` (720p,
24 fps, com marcadores de capítulo), ajuste as legendas, os campos `start`
e a duração na capa. Com FFmpeg, libx264 e ffprobe instalados, execute
`pnpm media:hls` localmente. O comando substitui a pasta gerada
`public/media/hls`. Inclua as alterações no commit, inclusive a remoção
da versão anterior. A Vercel serve os arquivos estáticos e o navegador
pode reutilizar os trechos já vistos. O build não converte vídeo.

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
