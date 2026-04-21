<template>
  <div class="chart-container">
    <h3>Bitcoin Live Price</h3>
    <p class="price">${{ price }}</p>
    <p :class="changeClass">24h: {{ change }}%</p>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script>
import { Chart, registerables } from 'chart.js'
import { LocalNotifications } from '@capacitor/local-notifications'

Chart.register(...registerables)

export default {
  name: 'LiveChart',
  data() {
    return {
      price: 0,
      change: 0,
      lastPrice: 0,
      chart: null
    }
  },
  computed: {
    changeClass() {
      return this.change >= 0 ? 'positive' : 'negative'
    }
  },
  methods: {
    async fetchPrice() {
      const res = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true'
      )
      const data = await res.json()
      const currentPrice = data.bitcoin.usd
      this.change = data.bitcoin.usd_24h_change.toFixed(2)
      this.price = currentPrice

      // Send notification if price changed
      if (this.lastPrice !== 0 && this.lastPrice !== currentPrice) {
        if (currentPrice > this.lastPrice) {
          this.sendNotification('Bitcoin Price Increased', `Price: $${currentPrice}`)
        } else if (currentPrice < this.lastPrice) {
          this.sendNotification('Bitcoin Price Decreased', `Price: $${currentPrice}`)
        }
      }

      this.lastPrice = currentPrice
    },

    async fetchChartData() {
      const res = await fetch(
        'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1'
      )
      const data = await res.json()
      const prices = data.prices.map(p => p[1])
      const labels = data.prices.map(p => new Date(p[0]).toLocaleTimeString())
      this.renderChart(labels, prices)
    },

    renderChart(labels, prices) {
      const ctx = this.$refs.chartCanvas.getContext('2d')
      if (this.chart) this.chart.destroy() // destroy previous chart

      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'BTC Price',
            data: prices,
            borderColor: '#3b82f6',
            borderWidth: 2,
            tension: 0.3,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      })
    },

    async sendNotification(title, body) {
      const id = Math.floor(new Date().getTime() % 2147483647);
      await LocalNotifications.schedule({
        notifications: [
          {
            title: title,
            body: body,
            id,
            schedule: { at: new Date(Date.now() + 1000) } // 1 sec later
          }
        ]
      })
    }
  },
  async mounted() {
    await LocalNotifications.requestPermissions() // ask user permission
    await this.fetchPrice()
    await this.fetchChartData()

    // Update every 30 seconds
    setInterval(async () => {
      await this.fetchPrice()
      await this.fetchChartData()
    }, 30000)
  }
}
</script>

<style scoped>
.chart-container {
  background: #1e293b;
  padding: 1rem;
  border-radius: 0.5rem;
  color: white;
  height: 400px;
}

.price { font-size: 1.5rem; font-weight: bold; }
.positive { color: #16a34a; }
.negative { color: #dc2626; }

canvas { margin-top: 1rem; height: 250px !important; }
</style>
