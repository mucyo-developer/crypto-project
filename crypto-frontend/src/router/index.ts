import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/Dashboard.vue'
import LiveChartView from '../views/LiveChartView.vue'
import PredictionView from '../views/PredictionView.vue'

const routes = [
  { path:'/', component: DashboardView },
  { path:'/livechart', component: LiveChartView },
  { path:'/prediction', component: PredictionView }
]
const router = createRouter({
  history: createWebHashHistory(), // ✅ FIX
  routes
})

export default router
