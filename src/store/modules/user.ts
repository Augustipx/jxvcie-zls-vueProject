import type { User } from '@/types'
import users from '@/data/users.json'

interface UserState {
  user: User | null
}

function readUser(): User | null {
  // 刷新页面后，从 localStorage 恢复上次登录的用户
  const saved = localStorage.getItem('party-user')
  return saved ? JSON.parse(saved) : null
}

const state: UserState = { user: readUser() }

export default {
  namespaced: true,
  state,
  mutations: {
    setUser(state: UserState, user: User) {
      state.user = user
      localStorage.setItem('party-user', JSON.stringify(user))
    },
    logout(state: UserState) {
      state.user = null
      localStorage.removeItem('party-user')
    },
  },
  actions: {
    login({ commit }: { commit: (type: string, payload?: unknown) => void }, form: { username: string; password: string }) {
      // 在本地用户数据中查找用户名和密码都匹配的账号
      const user = (users as User[]).find(
        (item) => item.username === form.username && item.password === form.password,
      )
      if (!user) throw new Error('用户名或密码错误')
      commit('setUser', user)
      return user
    },
    logout({ commit }: { commit: (type: string) => void }) {
      commit('logout')
    },
  },
  getters: {
    currentUser: (state: UserState) => state.user,
    isLoggedIn: (state: UserState) => Boolean(state.user),
  },
}
