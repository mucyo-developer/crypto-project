import { defineStore } from "pinia"
import { predict } from "@/services/api"

export const usePredictionStore = defineStore("prediction", {
  state: () => ({
    symbol: "BTCUSDT",
    signal: "",
    confidence: 0,
    loading: false
  }),

  actions: {
    async fetchPrediction() {
  this.loading = true
  try {
    const data = await predict(this.symbol)

    this.signal = data.signals      
    this.confidence = data.confidence

  } catch (error) {
    console.error(error)
  }
  this.loading = false
}

  }
})
