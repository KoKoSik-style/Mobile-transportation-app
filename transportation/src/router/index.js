import { createRouter, createWebHashHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Orders from '../views/Orders.vue'
import Trips from '../views/Trips.vue'
import Drivers from '../views/Drivers.vue'
import Clients from '../views/Clients.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login },
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/orders', name: 'Orders', component: Orders },
  { path: '/trips', name: 'Trips', component: Trips },
  { path: '/drivers', name: 'Drivers', component: Drivers },
  { path: '/clients', name: 'Clients', component: Clients },
  { path: '/:pathMatch(.*)*', redirect: '/login' }
]

export default createRouter({
  // Hash-навигация работает на GitHub Pages без перенаправлений на сервере
  history: createWebHashHistory(),
  routes
})