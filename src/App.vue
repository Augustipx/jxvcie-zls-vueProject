<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import type { User } from '@/types'

const store = useStore()
const router = useRouter()
const user = computed(() => store.getters['user/currentUser'] as User | null)

const navs = [
  { to: '/', label: '首页' },
  { to: '/news', label: '党建动态' },
  { to: '/category/要闻', label: '工作要闻' },
  { to: '/category/学习', label: '学习资料' },
  { to: '/category/基层', label: '基层动态' },
  { to: '/category/简报', label: '工作简报' },
]

async function logout() {
  await store.dispatch('user/logout')
  router.push('/')
}
</script>

<template>
  <header>
    <div class="top-banner">
      <img src="/images/header.jpg" alt="校园党建学习平台" />
    </div>
    <nav class="nav">
      <div class="container nav-inner">
        <RouterLink v-for="nav in navs" :key="nav.to" :to="nav.to">{{ nav.label }}</RouterLink>
        <span class="spacer"></span>
        <RouterLink v-if="!user" to="/login">登录</RouterLink>
        <template v-else>
          <RouterLink to="/profile">{{ user.name }}</RouterLink>
          <button class="link-btn" type="button" @click="logout">退出</button>
        </template>
      </div>
    </nav>
  </header>

  <main class="container page">
    <RouterView />
  </main>

  <footer class="footer">
    <strong>江西工业工程职业技术学院 · 校园党建学习平台</strong>
    <p>Vue3 课程仿写练习 · 本地模拟数据</p>
  </footer>
</template>
