<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'

const route = useRoute()
const router = useRouter()
const store = useStore()
const form = reactive({ username: '', password: '' })
const error = ref('')
const submitting = ref(false)

async function submit() {
  error.value = ''
  if (!form.username || !form.password) {
    error.value = '请输入用户名和密码'
    return
  }
  submitting.value = true
  try {
    await store.dispatch('user/login', { ...form })
    router.push(String(route.query.redirect || '/'))
  } catch (err) {
    error.value = err instanceof Error ? err.message : '登录失败'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="panel">
    <h1>用户登录</h1>
    <form @submit.prevent="submit">
      <div class="field">
        <label for="username">用户名</label>
        <input id="username" v-model.trim="form.username" autocomplete="username" placeholder="请输入用户名" />
      </div>
      <div class="field">
        <label for="password">密码</label>
        <input id="password" v-model="form.password" type="password" autocomplete="current-password" placeholder="请输入密码" />
      </div>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn primary block" type="submit" :disabled="submitting">
        {{ submitting ? '登录中...' : '登录' }}
      </button>
    </form>
    <p class="hint">演示账号：student / 123456<br />或 party / 123456</p>
  </section>
</template>
