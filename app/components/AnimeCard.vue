<script setup lang="ts">
import type { Anime } from '~/types/anime'
defineProps<{ anime: Anime }>()
</script>

<template>
  <NuxtLink :to="`/anime/${anime.mal_id}`" class="card">
    <img :src="anime.images.jpg.image_url" :alt="anime.title" loading="lazy">
    <div>
      <h2>{{ anime.title }}</h2>
      <p>{{ anime.year ?? 'Ano não informado' }} · Nota {{ anime.score ?? '—' }}</p>
    </div>
  </NuxtLink>
</template>

<style scoped>
.card { display:block; border:1px solid #ddd; border-radius:12px; overflow:hidden; color:inherit; text-decoration:none; }
.card img { width:100%; aspect-ratio:3/4; object-fit:cover; display:block; }
.card div { padding:12px; }
.card h2 { font-size:1rem; margin:0 0 6px; }
.card p { margin:0; color:#666; }
</style>
