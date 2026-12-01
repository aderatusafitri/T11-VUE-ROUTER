import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import ResepView from '../views/ResepView.vue'
import DetailResepView from '../views/DetailResepView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'beranda', component: BerandaView },
    { path: '/resep', name: 'resep', component: ResepView },
    { path: '/resep/:id', name: 'detail-resep', component: DetailResepView },
    { path: '/tentang', name: 'tentang', component: TentangView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ]
})

export default router