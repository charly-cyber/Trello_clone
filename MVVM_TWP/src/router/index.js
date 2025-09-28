import { createRouter, createWebHistory } from 'vue-router'
import PostDetail from '@/views/PostDetail.vue'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Accueil - Tableau Trello',
    },
  },

  {
    path: '/posts/:id',
    name: 'PostDetail',
    component: PostDetail,
    meta: {
      title: "Détail de l'article",
    },
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} - Mon App`
  }
  next()
})

export default router
