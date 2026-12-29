<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import LoadingBox from '@/components/LoadingBox.vue'
import type { News, User } from '@/types'

const store = useStore()
const router = useRouter()
const user = computed(() => store.getters['user/currentUser'] as User | null)
const loading = computed(() => store.state.news.loading)
const study = computed(() => (store.getters['news/byCategory']('学习') as News[]).slice(0, 3))

onMounted(() => store.dispatch('news/fetchNews'))

async function logout() {
  await store.dispatch('user/logout')
  router.push('/')
}
</script>

<template>
  <div v-if="user" class="profile">
    <section class="panel-card">
      <div class="avatar">{{ user.name[0] }}</div>
      <h2 class="center">{{ user.name }}</h2>
      <p class="muted center">{{ user.role }}</p>
      <ul class="info-list">
        <li><span>所属支部</span><strong>{{ user.branch }}</strong></li>
        <li><span>加入日期</span><strong>{{ user.joinDate }}</strong></li>
        <li><span>学习时长</span><strong>{{ user.studyHours }} 小时</strong></li>
        <li><span>完成学习</span><strong>{{ user.completedCount }} 项</strong></li>
      </ul>
      <button class="btn block" type="button" @click="logout">退出登录</button>
    </section>

    <section class="panel-card">
      <div class="section-title">
        <h2>我的学习</h2>
      </div>
      <LoadingBox v-if="loading" />
      <ul v-else class="study-list">
        <li v-for="item in study" :key="item.id">
          <RouterLink :to="`/news/${item.id}`">{{ item.title }}</RouterLink>
          <span>{{ item.date }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>
