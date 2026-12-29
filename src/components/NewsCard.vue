<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { News } from '@/types'

defineProps<{ item: News }>()
</script>

<template>
  <RouterLink class="card news-card" :to="`/news/${item.id}`">
    <img v-if="item.cover" :src="item.cover" :alt="item.title" />
    <div v-else class="cover">{{ item.category }}</div>
    <div class="card-body">
      <span class="tag">{{ item.category }}</span>
      <h3>{{ item.title }}</h3>
      <p>{{ item.summary }}</p>
      <small>{{ item.date }} · {{ item.views }} 阅读</small>
    </div>
  </RouterLink>
</template>
