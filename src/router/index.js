import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LibrosView from '../views/LibrosView.vue'
import DetalleView from '../views/DetalleView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/libros',
    name: 'Libros',
    component: LibrosView
  },
  {
    path: '/libros/:id',
    name: 'DetalleLibro',
    component: DetalleView,
    props: true
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})