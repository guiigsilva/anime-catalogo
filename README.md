# Catálogo de Animes

Projeto pessoal em Vue 3, Nuxt e TypeScript consumindo a Jikan API (MyAnimeList), uma API REST pública e gratuita.

## Funcionalidades
- Busca de animes com debounce de 400ms
- Paginação usando os metadados da API
- Página de detalhe por rota dinâmica `/anime/[id]`
- Estados de loading, vazio e erro
- Tratamento de HTTP 404 e 429 (rate limit)
- Camada de API tipada em `app/services/jikan.ts`

## Como rodar
```bash
npm install
npm run dev
```

## Stack
Vue 3 · Nuxt · TypeScript · Jikan API

## O que aprendi
- TODO: preencher depois de concluir (debounce, paginação, tipagem de respostas e rate limit).

## Próximos passos
- [ ] Temporada atual na tela inicial (`GET /seasons/now`)
- [ ] Favoritos com localStorage
- [ ] Deploy público e screenshot/GIF neste README
