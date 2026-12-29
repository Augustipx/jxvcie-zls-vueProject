<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import LoadingBox from '@/components/LoadingBox.vue'
import type { News } from '@/types'

const route = useRoute()
const router = useRouter()
const store = useStore()
const copied = ref('')

// 从路由参数中取出文章 id
const id = computed(() => Number(route.params.id))
// 根据 id 从 Vuex 中取出对应文章
const item = computed(() => store.getters['news/byId'](id.value) as News | undefined)
const loading = computed(() => store.state.news.loading)
// 正文用空行分段，每一段渲染成一个 p 标签
const paragraphs = computed(() => item.value?.content.split('\n\n') || [])

onMounted(() => store.dispatch('news/fetchNews'))

async function share() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = '链接已复制'
  } catch {
    copied.value = '请复制浏览器地址栏'
  }
  window.setTimeout(() => (copied.value = ''), 2000)
}
</script>

<template>
  <LoadingBox v-if="loading" />
  <div v-else-if="!item" class="empty">
    <p>没有找到这篇文章</p>
    <button class="btn" type="button" @click="router.back()">返回</button>
  </div>
  <article v-else class="detail">
    <span class="tag">{{ item.category }}</span>
    <h1>{{ item.title }}</h1>
    <div class="meta">
      <span>作者：{{ item.author }}</span>
      <span>发布时间：{{ item.date }}</span>
      <span>{{ item.views }} 阅读</span>
    </div>
    <img v-if="item.cover" class="detail-cover" :src="item.cover" :alt="item.title" />
    <div class="content">
      <p v-for="(text, index) in paragraphs" :key="index">{{ text }}</p>
    </div>
    <div class="actions">
      <button class="btn" type="button" @click="router.back()">返回</button>
      <button class="btn primary" type="button" @click="share">分享</button>
      <span class="share-tip">{{ copied }}</span>
    </div>
  </article>
</template>
