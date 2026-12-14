import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Orders from '../views/Orders.vue'
import Trips from '../views/Trips.vue'
import Drivers from '../views/Drivers.vue'
import Clients from '../views/Clients.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', component: Login },
    { path: '/', component: Dashboard },
    { path: '/orders', component: Orders },
    { path: '/trips', component: Trips },
    { path: '/drivers', component: Drivers },
    { path: '/clients', component: Clients },
  ]
})

export default router