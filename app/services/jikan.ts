import type { AnimeDetailResponse, AnimeSearchResponse } from '~/types/anime'

export class JikanError extends Error {
  constructor(message: string, public status?: number) { super(message) }
}

async function request<T>(path: string): Promise<T> {
  const config = useRuntimeConfig()
  try {
    return await $fetch<T>(`${config.public.jikanBaseUrl}${path}`)
  } catch (error: unknown) {
    const status = (error as { status?: number; statusCode?: number })?.status
      ?? (error as { statusCode?: number })?.statusCode
    if (status === 429) throw new JikanError('Muitas requisições. Aguarde alguns segundos e tente novamente.', 429)
    if (status === 404) throw new JikanError('Anime não encontrado.', 404)
    throw new JikanError('Não foi possível carregar os dados. Verifique sua conexão.', status)
  }
}

export function searchAnime(query: string, page = 1, limit = 12) {
  const params = new URLSearchParams({ q: query, page: String(page), limit: String(limit), sfw: 'true' })
  return request<AnimeSearchResponse>(`/anime?${params.toString()}`)
}

export function getAnimeById(id: number) {
  return request<AnimeDetailResponse>(`/anime/${id}`)
}

// TODO (Guilherme): adicionar getSeasonNow() usando GET /seasons/now
