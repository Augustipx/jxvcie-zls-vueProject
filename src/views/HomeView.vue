<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useStore } from 'vuex'
import NewsCard from '@/components/NewsCard.vue'
import LoadingBox from '@/components/LoadingBox.vue'
import type { News } from '@/types'

const store = useStore()
const loading = computed(() => store.state.news.loading)
const all = computed(() => store.getters['news/allNews'] as News[])
const topNews = computed(() => all.value.filter((item) => item.top).slice(0, 3))
const headlines = computed(() => all.value.filter((item) => item.category === '要闻').slice(0, 3))
const study = computed(() => all.value.filter((item) => item.category === '学习').slice(0, 3))
const grassroots = computed(() =>
  all.value.filter((item) => item.category === '基层' && !item.showcase).slice(0, 3),
)
const showcase = computed(() => all.value.filter((item) => item.showcase))
const showcaseLoop = computed(() => [...showcase.value, ...showcase.value])

const entries = [
  { name: '要闻', desc: '学校党建工作重点新闻' },
  { name: '学习', desc: '理论学习资料与学习体会' },
  { name: '基层', desc: '各基层党组织活动动态' },
  { name: '简报', desc: '党建工作简报与经验交流' },
]

const blocks = computed(() => [
  { title: '工作要闻', to: '/category/要闻', items: headlines.value },
  { title: '学习资料', to: '/category/学习', items: study.value },
  { title: '基层动态', to: '/category/基层', items: grassroots.value },
])

const current = ref(0)
const hero = computed(() => topNews.value[current.value])
let timer: number | undefined

onMounted(() => {
  store.dispatch('news/fetchNews')
  timer = window.setInterval(() => {
    if (topNews.value.length) current.value = (current.value + 1) % topNews.value.length
  }, 3500)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="home-banner">
    <img src="/images/header.jpg" alt="学习贯彻习近平新时代中国特色社会主义思想主题教育" />
    <div class="container banner-content">
      <div class="welcome-box">
        <span class="eyebrow">江西工业工程职业技术学院</span>
        <h1>让党建工作更容易了解</h1>
        <p>汇集工作要闻、理论学习、基层动态和工作展示，方便师生快速查找党建信息。</p>
      </div>
    </div>
  </section>
  <LoadingBox v-if="loading" />
  <template v-else>
    <section class="home-actions">
      <div class="quick-head">
        <h2>常用入口</h2>
        <span>快速进入你需要的内容</span>
      </div>
      <div class="entry-grid">
        <RouterLink v-for="entry in entries" :key="entry.name" class="entry-card" :to="`/category/${entry.name}`">
          <strong>{{ entry.name }}</strong>
          <span>{{ entry.desc }}</span>
        </RouterLink>
      </div>
    </section>

    <section v-if="hero" class="home-section">
      <div class="home-section-title">
        <h2>党建要闻</h2>
        <RouterLink to="/news">更多 &gt;</RouterLink>
      </div>
      <div class="hero">
        <RouterLink class="hero-link" :to="`/news/${hero.id}`">
          <img :src="hero.cover || '/images/news1.jpg'" :alt="hero.title" />
          <div class="hero-text">
            <span class="tag">{{ hero.category }}</span>
            <h2>{{ hero.title }}</h2>
            <p>{{ hero.summary }}</p>
          </div>
        </RouterLink>
        <div class="dots">
          <button
            v-for="(item, index) in topNews"
            :key="item.id"
            :class="{ active: index === current }"
            type="button"
            :aria-label="`切换到第 ${index + 1} 张`"
            @click="current = index"
          ></button>
        </div>
      </div>
    </section>

    <section v-for="block in blocks" :key="block.title" class="home-section">
      <div class="home-section-title">
        <h2>{{ block.title }}</h2>
        <RouterLink :to="block.to">更多 &gt;</RouterLink>
      </div>
      <div class="grid">
        <NewsCard v-for="item in block.items" :key="item.id" :item="item" />
      </div>
    </section>

    <section v-if="showcase.length" class="home-section">
      <div class="home-section-title">
        <h2>工作展示</h2>
        <RouterLink to="/category/基层">更多 &gt;</RouterLink>
      </div>
      <div class="showcase-wrap">
        <div class="showcase-track">
          <RouterLink
            v-for="(item, index) in showcaseLoop"
            :key="`${item.id}-${index}`"
            class="showcase-item"
            :to="`/news/${item.id}`"
          >
            <img :src="item.cover" :alt="item.title" />
            <span>{{ item.title }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </template>
</template>
