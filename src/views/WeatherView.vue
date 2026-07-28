<template>
  <section class="weather-page">
    <div class="text-center mb-4">
      <h1>WEATHER APP</h1>
      <p class="text-muted">Search for the current weather by city.</p>
    </div>

    <form class="input-group mx-auto search-bar" @submit.prevent="searchByCity">
      <input
        v-model="city"
        type="text"
        class="form-control"
        placeholder="Enter a city, e.g. Clayton, AU"
        aria-label="City name"
      />
      <button class="btn btn-primary" type="submit" :disabled="loading">
        {{ loading ? 'Searching...' : 'Search' }}
      </button>
    </form>

    <div v-if="errorMessage" class="alert alert-danger mx-auto mt-3 weather-card" role="alert">
      {{ errorMessage }}
    </div>

    <div v-if="weatherData" class="card mx-auto mt-4 text-center weather-card">
      <div class="card-body">
        <h2 class="card-title">{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        <img :src="iconUrl" :alt="`${weatherDescription} weather icon`" width="100" height="100" />
        <p class="display-5 mb-1">{{ temperature }} °C</p>
        <p class="card-text text-capitalize">{{ weatherDescription }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import axios from 'axios'

const apikey = 'ce786586be92ed98bca69b4b8b2450f0'

export default {
  name: 'WeatherView',
  data() {
    return {
      city: '',
      weatherData: null,
      loading: false,
      errorMessage: ''
    }
  },
  computed: {
    temperature() {
      return this.weatherData ? Math.round(this.weatherData.main.temp) : null
    },
    weatherDescription() {
      return this.weatherData?.weather?.[0]?.description ?? ''
    },
    iconUrl() {
      return this.weatherData
        ? `https://openweathermap.org/img/wn/${this.weatherData.weather[0].icon}@2x.png`
        : null
    }
  },
  mounted() {
    this.fetchCurrentLocationWeather()
  },
  methods: {
    async fetchCurrentLocationWeather() {
      if (!navigator.geolocation) return

      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords
        const url =
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}` +
          `&lon=${longitude}&appid=${apikey}&units=metric`
        await this.fetchWeatherData(url)
      })
    },
    async searchByCity() {
      const cityName = this.city.trim()

      if (!cityName) {
        this.errorMessage = 'Please enter a city name.'
        return
      }

      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}` +
        `&appid=${apikey}&units=metric`
      await this.fetchWeatherData(url)
    },
    async fetchWeatherData(url) {
      this.loading = true
      this.errorMessage = ''

      try {
        const response = await axios.get(url)
        this.weatherData = response.data
      } catch (error) {
        console.error('Error fetching weather data:', error)
        this.weatherData = null
        this.errorMessage =
          error.response?.status === 404
            ? 'City not found. Please check the city name and try again.'
            : 'Unable to retrieve weather data. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.weather-page {
  padding: 2rem 0;
}

.search-bar,
.weather-card {
  max-width: 560px;
}
</style>
