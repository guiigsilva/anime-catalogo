export interface AnimeImage { jpg: { image_url: string; large_image_url?: string } }
export interface AnimeGenre { mal_id: number; name: string }
export interface Anime {
  mal_id: number
  title: string
  title_english?: string | null
  images: AnimeImage
  score?: number | null
  year?: number | null
  episodes?: number | null
  synopsis?: string | null
  genres?: AnimeGenre[]
  studios?: { mal_id: number; name: string }[]
}
export interface Pagination {
  last_visible_page: number
  has_next_page: boolean
  current_page: number
}
export interface AnimeSearchResponse { data: Anime[]; pagination: Pagination }
export interface AnimeDetailResponse { data: Anime }
