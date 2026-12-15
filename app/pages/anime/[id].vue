<script setup lang="ts">
import { getAnimeById } from '~/services/jikan'
const route = useRoute()
const id = Number(route.params.id)
const { data, pending, error } = await useAsyncData(`anime-${id}`, () => getAnimeById(id))
const anime = computed(() => data.value?.data)
</script>

<template>
  <main class="container">
    <NuxtLink to="/">← Voltar</NuxtLink>
    <p v-if="pending">Carregando...</p>
    <p v-else-if="error" role="alert">Não foi possível carregar este anime.</p>
    <article v-else-if="anime">
      <h1>{{ anime.title }}</h1>
      <img :src="anime.images.jpg.large_image_url || anime.images.jpg.image_url" :alt="anime.title">
      <p><strong>Nota:</strong> {{ anime.score ?? '—' }} · <strong>Episódios:</strong> {{ anime.episodes ?? '—' }}</p>
      <p><strong>Gêneros:</strong> {{ anime.genres?.map(g => g.name).join(', ') || 'Não informado' }}</p>
      <p><strong>Estúdios:</strong> {{ anime.studios?.map(s => s.name).join(', ') || 'Não informado' }}</p>
      <p>{{ anime.synopsis || 'Sinopse não disponível.' }}</p>
      <!-- TODO (Guilherme): traduzir/adaptar sinopse e adicionar trailer quando houver -->
    </article>
  </main>
</template>

<style scoped>
.container { max-width:800px; margin:0 auto; padding:24px; font-family:system-ui,sans-serif; }
img { max-width:320px; width:100%; border-radius:12px; }
</style>
