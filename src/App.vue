<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import type { User } from '@/types'

const store = useStore()
const router = useRouter()
const user = computed(() => store.getters['user/currentUser'] as User | null)
const searchText = ref('')

const navs = [
  { to: '/', label: '首页' },
  { to: '/news', label: '党建动态' },
  { to: '/category/要闻', label: '工作要闻' },
  { to: '/category/学习', label: '学习资料' },
  { to: '/category/基层', label: '基层动态' },
  { to: '/category/简报', label: '工作简报' },
]

function search() {
  const q = searchText.value.trim()
  router.push({ path: '/news', query: q ? { q } : {} })
}

async function logout() {
  await store.dispatch('user/logout')
  router.push('/')
}
</script>

<template>
  <div class="gov-topbar">
    <div class="container topbar-inner">
      <span>欢迎访问江西工业工程职业技术学院党建工作平台</span>
      <div class="topbar-links">
        <RouterLink to="/">首页</RouterLink>
        <span>|</span>
        <RouterLink to="/news">党建动态</RouterLink>
        <span>|</span>
        <RouterLink v-if="!user" to="/login">登录</RouterLink>
        <template v-else>
          <RouterLink to="/profile">{{ user.name }}</RouterLink>
          <button class="link-btn" type="button" @click="logout">退出</button>
        </template>
      </div>
    </div>
  </div>

  <header class="gov-header">
    <div class="container masthead">
      <RouterLink class="brand" to="/">
        <div class="emblem">党</div>
        <div>
          <h1>江西工业工程职业技术学院</h1>
          <p>党建工作平台</p>
        </div>
      </RouterLink>
      <form class="gov-search" @submit.prevent="search">
        <input v-model="searchText" placeholder="请输入关键词" aria-label="站内搜索" />
        <button type="submit">搜索</button>
      </form>
    </div>
  </header>

  <nav class="gov-nav">
    <div class="container nav-inner">
      <RouterLink v-for="nav in navs" :key="nav.to" :to="nav.to">{{ nav.label }}</RouterLink>
      <span class="spacer"></span>
    </div>
  </nav>

  <main class="container page">
    <RouterView />
  </main>

  <footer class="gov-footer">
    <div class="container footer-grid">
      <div>
        <strong>江西工业工程职业技术学院</strong>
        <p>党建工作平台</p>
      </div>
      <div>
        <p>主办单位：江西工业工程职业技术学院党委</p>
        <p>地址：江西省萍乡市经济开发区玉湖东路106号</p>
      </div>
      <div>
        <p>联系电话：0799-7062188</p>
        <p>赣ICP备14000244号</p>
      </div>
    </div>
    <div class="copyright">Copyright © 2011-2026 江西工业工程职业技术学院党委 · Vue3 课程仿写项目</div>
  </footer>
</template>
