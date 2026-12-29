import { createStore } from 'vuex'
import user from './modules/user'
import news from './modules/news'

export default createStore({
  modules: { user, news },
})
