<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useStore } from 'vuex'
import NewsCard from '@/components/NewsCard.vue'
import LoadingBox from '@/components/LoadingBox.vue'
import type { News } from '@/types'

const route = useRoute()
const store = useStore()
const keyword = ref(String(route.query.q || ''))
const category = computed(() => String(route.params.category || ''))
const all = computed(() => store.getters['news/allNews'] as News[])
const loading = computed(() => store.state.news.loading)

const tabs = [
  { name: '', label: '全部' },
  { name: '要闻', label: '要闻' },
  { name: '学习', label: '学习' },
  { name: '基层', label: '基层' },
  { name: '简报', label: '简报' },
]

const title = computed(() => category.value || '党建动态')
const filtered = computed(() => {
  const key = keyword.value.trim().toLowerCase()
  return all.value.filter((item) => {
    const inCategory = !category.value || item.category === category.value
    const inKeyword = !key || `${item.title}${item.summary}`.toLowerCase().includes(key)
    return inCategory && inKeyword
  })
})

watch(
  () => route.query.q,
  (q) => {
    keyword.value = String(q || '')
  },
)

onMounted(() => store.dispatch('news/fetchNews'))
</script>

<template>
  <section class="page-head">
    <div>
      <span class="eyebrow">党建资讯</span>
      <h1>{{ title }}</h1>
    </div>
    <input v-model="keyword" class="search" placeholder="搜索标题或摘要" />
  </section>

  <div class="tabs">
    <RouterLink
      v-for="tab in tabs"
      :key="tab.name"
      :to="tab.name ? `/category/${tab.name}` : '/news'"
    >
      {{ tab.label }}
    </RouterLink>
  </div>

  <LoadingBox v-if="loading" />
  <div v-else-if="filtered.length" class="grid">
    <NewsCard v-for="item in filtered" :key="item.id" :item="item" />
  </div>
  <div v-else class="empty">没有找到相关内容</div>
</template>
