import type { News } from '@/types'
import news from '@/data/news.json'

interface NewsState {
  list: News[]
  loading: boolean
  loaded: boolean
}

const state: NewsState = { list: [], loading: false, loaded: false }

export default {
  namespaced: true,
  state,
  mutations: {
    setList(state: NewsState, list: News[]) {
      state.list = list
      state.loaded = true
    },
    setLoading(state: NewsState, loading: boolean) {
      state.loading = loading
    },
  },
  actions: {
    async fetchNews({ state, commit }: { state: NewsState; commit: (type: string, payload?: unknown) => void }) {
      if (state.loaded) return
      commit('setLoading', true)
      await new Promise((resolve) => setTimeout(resolve, 350))
      commit('setList', news as News[])
      commit('setLoading', false)
    },
  },
  getters: {
    allNews: (state: NewsState) => state.list,
    byId: (state: NewsState) => (id: number) => state.list.find((item) => item.id === id),
    byCategory: (state: NewsState) => (category: string) =>
      state.list.filter((item) => item.category === category),
  },
}
