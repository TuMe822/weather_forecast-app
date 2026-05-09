import { defineStore } from 'pinia';

export const useWeatherStore = defineStore('weather', {
  state: () => ({
    city: 'London',
    country: 'England',
    latitude: 51.5085,
    longitude: -0.1257,
    forecastDays: [],
    loading: false,
    error: null
  }),

  actions: {
    setLocation(location) {
      this.city = location.name;
      this.country = location.country || '';
      this.latitude = location.latitude;
      this.longitude = location.longitude;
    },

    async fetchForecast() {
      this.loading = true;
      this.error = null;

      const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${this.latitude}` +
        `&longitude=${this.longitude}` +
        '&daily=precipitation_sum,precipitation_probability_max,precipitation_hours,temperature_2m_max,temperature_2m_min,weather_code' +
        '&timezone=auto';

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error('Weather request failed');
        }

        const data = await response.json();

        // Muodostetaan jokaisesta päivästä oma olio näkymää varten
        this.forecastDays = data.daily.time.map((date, index) => {
          return {
            date: date,
            rainMm: data.daily.precipitation_sum[index],
            rainProbability: data.daily.precipitation_probability_max[index],
            rainHours: data.daily.precipitation_hours[index],
            maxTemp: data.daily.temperature_2m_max[index],
            minTemp: data.daily.temperature_2m_min[index],
            weatherCode: data.daily.weather_code[index]
          };
        });
      } catch (err) {
        this.error = 'Sääennusteen hakeminen ei onnistunut juuri nyt.';
        console.error('Forecast fetch failed:', err);
      } finally {
        this.loading = false;
      }
    }
  }
});
