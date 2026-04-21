<template>
  <div class="prediction-panel">
    <h3>📊 Market Prediction</h3>

    <div class="change">24h Change: {{ change }}%</div>

    <div class="recommendation" :class="recommendationClass">
      {{ recommendation }}
    </div>

    <button @click="fetchPrediction">🔄 Refresh</button>
  </div>
</template>

<script>
import { LocalNotifications } from '@capacitor/local-notifications'

export default {
  name: 'Prediction',
  data() {
    return {
      change: 0,
      recommendation: 'Loading...',
      lastRecommendation: ''
    }
  },
  computed: {
    recommendationClass() {
      return {
        buy: this.recommendation === 'Buy',
        sell: this.recommendation === 'Sell',
        hold: this.recommendation === 'Hold'
      }
    }
  },
  methods: {
    async fetchPrediction() {
      try {
        const res = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true'
        )

        if (!res.ok) throw new Error('Network response not ok')

        const data = await res.json()
        this.change = data.bitcoin.usd_24h_change.toFixed(2)

        // Decide recommendation
        if (this.change > 2) {
          this.recommendation = 'Buy'
        } else if (this.change < -2) {
          this.recommendation = 'Sell'
        } else {
          this.recommendation = 'Hold'
        }

        // Send notification if recommendation changed
        if (this.lastRecommendation !== this.recommendation) {
          await this.sendNotification(
            '📢 Market Update',
            `Recommendation: ${this.recommendation} (${this.change}%)`
          )
          this.lastRecommendation = this.recommendation
        }

      } catch (error) {
        console.error('Fetch error:', error)

        // Prevent crash
        this.recommendation = 'No Internet ❌'
        this.change = 0
      }
    },

    async sendNotification(title, body) {
      try {
        const id = Math.floor(Date.now() % 2147483647)

        await LocalNotifications.schedule({
          notifications: [
            {
              id, // ✅ must be number
              title,
              body,
              schedule: { at: new Date(Date.now() + 500) }
            }
          ]
        })
      } catch (err) {
        console.error('Notification error:', err)
      }
    }
  },

  async mounted() {
    try {
      await LocalNotifications.requestPermissions()
    } catch (e) {
      console.warn('Permission error:', e)
    }

    this.fetchPrediction()

    // Auto refresh every 30s
    setInterval(this.fetchPrediction, 30000)
  }
}
</script>

<style scoped>
.prediction-panel {
  background: #1e293b;
  padding: 1rem;
  border-radius: 12px;
  color: white;
  text-align: center;
}

.change {
  margin-top: 10px;
  font-size: 16px;
}

.recommendation {
  margin-top: 1rem;
  padding: 0.7rem;
  border-radius: 8px;
  font-weight: bold;
  font-size: 18px;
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
  padding: 0.6rem 1.2rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
</style>
