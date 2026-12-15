<script setup lang="ts">
import { searchAnime } from '~/services/jikan'
import type { Anime, Pagination } from '~/types/anime'

const { query, debouncedQuery } = useDebouncedSearch(400)
const page = ref(1)
const results = ref<Anime[]>([])
const pagination = ref<Pagination | null>(null)
const loading = ref(false)
const errorMessage = ref('')

async function load() {
  if (!debouncedQuery.value) { results.value = []; pagination.value = null; return }
  loading.value = true; errorMessage.value = ''
  try {
    const response = await searchAnime(debouncedQuery.value, page.value)
    results.value = response.data
    pagination.value = response.pagination
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Erro inesperado.'
  } finally { loading.value = false }
}

watch(debouncedQuery, () => { page.value = 1; load() })
watch(page, load)

// TODO (Guilherme): na tela inicial sem busca, mostrar /seasons/now
</script>

<template>
  <main class="container">
    <h1>Catálogo de Animes</h1>
    <input v-model="query" type="search" placeholder="Buscar anime..." aria-label="Buscar anime">
    <p v-if="loading">Carregando...</p>
    <p v-else-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p v-else-if="debouncedQuery && results.length === 0">Nenhum anime encontrado.</p>
    <section v-else class="grid">
      <AnimeCard v-for="anime in results" :key="anime.mal_id" :anime="anime" />
    </section>
    <nav v-if="pagination" class="pagination">
      <button :disabled="page <= 1 || loading" @click="page--">Anterior</button>
      <span>Página {{ page }} de {{ pagination.last_visible_page }}</span>
      <button :disabled="!pagination.has_next_page || loading" @click="page++">Próxima</button>
    </nav>
  </main>
</template>

<style scoped>
.container { max-width:1100px; margin:0 auto; padding:24px; font-family:system-ui,sans-serif; }
input { width:100%; padding:12px; margin-bottom:20px; font-size:1rem; }
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:16px; }
.pagination { display:flex; gap:12px; align-items:center; justify-content:center; margin-top:24px; }
</style>
