<template>
  <div class="dashboard-container">

    <div class="content-area">

      <!-- Coin Selector -->
      <div class="coin-selector">
        <label>Select Coin:</label>
        <select v-model="selectedCoin" @change="updateCoin">
          <option value="bitcoin">Bitcoin (BTC)</option>
          <option value="ethereum">Ethereum (ETH)</option>
          <option value="binancecoin">Binance Coin (BNB)</option>
        </select>
      </div>

      <!-- Chart -->
      <div class="card">
        <h3>{{ selectedCoin.toUpperCase() }} Live Price</h3>
        <p class="price">${{ price }}</p>
        <p :class="changeClass">24h: {{ change }}%</p>
        <canvas ref="chartCanvas"></canvas>
      </div>

      <!-- Prediction -->
      <div class="card">
        <h3>Market Prediction</h3>
        <div>24h Change: {{ change }}%</div>

        <div class="recommendation" :class="recommendationClass">
          {{ recommendation }}
        </div>

        <button @click="fetchMarketData">🔄 Refresh</button>
      </div>

    </div>
  </div>
</template>

<script>
import { Chart, registerables } from 'chart.js'
import { LocalNotifications } from '@capacitor/local-notifications'

Chart.register(...registerables)

export default {
  name: 'Dashboard',

  data() {
    return {
      selectedCoin: 'bitcoin',
      price: 0,
      change: 0,
      lastPrice: 0,
      recommendation: 'Loading...',
      lastRecommendation: '',
      chart: null
    }
  },

  computed: {
    changeClass() {
      return this.change >= 0 ? 'positive' : 'negative'
    },
    recommendationClass() {
      return {
        buy: this.recommendation === 'Buy',
        sell: this.recommendation === 'Sell',
        hold: this.recommendation === 'Hold'
      }
    }
  },

  methods: {
    async fetchMarketData() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${this.selectedCoin}&vs_currencies=usd&include_24hr_change=true`
        )

        if (!res.ok) throw new Error('Network error')

        const data = await res.json()
        const currentPrice = data[this.selectedCoin].usd

        this.change = data[this.selectedCoin].usd_24h_change.toFixed(2)
        this.price = currentPrice

        // Price change notification
        if (this.lastPrice !== 0 && this.lastPrice !== currentPrice) {
          this.sendNotification(
            `${this.selectedCoin.toUpperCase()} Update`,
            `Price: $${currentPrice}`
          )
        }

        this.lastPrice = currentPrice

        // Prediction logic
        if (this.change > 2) this.recommendation = 'Buy'
        else if (this.change < -2) this.recommendation = 'Sell'
        else this.recommendation = 'Hold'

        // Recommendation notification
        if (this.lastRecommendation !== this.recommendation) {
          this.sendNotification(
            'Market Alert',
            `${this.selectedCoin.toUpperCase()}: ${this.recommendation} (${this.change}%)`
          )
          this.lastRecommendation = this.recommendation
        }

      } catch (error) {
        console.error('Fetch error:', error)
        this.recommendation = 'No Internet ❌'
      }
    },

    async fetchChartData() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${this.selectedCoin}/market_chart?vs_currency=usd&days=1`
        )

        const data = await res.json()

        const prices = data.prices.map(p => p[1])
        const labels = data.prices.map(p =>
          new Date(p[0]).toLocaleTimeString()
        )

        this.renderChart(labels, prices)

      } catch (error) {
        console.error('Chart error:', error)
      }
    },

    renderChart(labels, prices) {
      const ctx = this.$refs.chartCanvas.getContext('2d')

      if (this.chart) this.chart.destroy()

      this.chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: `${this.selectedCoin.toUpperCase()} Price`,
              data: prices,
              borderColor: '#3b82f6',
              borderWidth: 2,
              tension: 0.3,
              fill: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      })
    },

    async sendNotification(title, body) {
      try {
        const id = Math.floor(Date.now() % 2147483647) // ✅ FIXED

        await LocalNotifications.schedule({
          notifications: [
            {
              id,
              title,
              body,
              schedule: { at: new Date(Date.now() + 500) }
            }
          ]
        })
      } catch (error) {
        console.error('Notification error:', error)
      }
    },

    updateCoin() {
      this.lastPrice = 0
      this.lastRecommendation = ''
      this.fetchMarketData()
      this.fetchChartData()
    }
  },

  async mounted() {
    try {
      await LocalNotifications.requestPermissions()
    } catch (e) {
      console.warn('Permission error:', e)
    }

    this.fetchMarketData()
    this.fetchChartData()

    setInterval(() => {
      this.fetchMarketData()
      this.fetchChartData()
    }, 30000)
  }
}
</script>

<style scoped>
.dashboard-container {
  height: 100vh;
  background: #0f172a;
  color: white;
}

.content-area {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.coin-selector {
  display: flex;
  flex-direction: column;
}

select {
  padding: 8px;
  border-radius: 8px;
  margin-top: 5px;
}

.card {
  background: #1e293b;
  padding: 1rem;
  border-radius: 12px;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
}

.positive {
  color: #16a34a;
}

.negative {
  color: #dc2626;
}

.recommendation {
  margin-top: 1rem;
  padding: 0.7rem;
  text-align: center;
  border-radius: 8px;
  font-weight: bold;
}

.buy {
  background: #16a34a;
}

.sell {
  background: #dc2626;
}

.hold {
  background: #fbbf24;
  color: black;
}

button {
  margin-top: 1rem;
  padding: 0.6rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
}

canvas {
  margin-top: 1rem;
  height: 250px !important;
}
</style>
