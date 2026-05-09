<template>
  <v-container class="py-8">
    <v-row justify="center">
      <v-col cols="12" md="10" lg="9">
        <v-card class="pa-6 pa-md-8" elevation="4" rounded="xl">
          <h1 class="text-h4 mb-2">Sade-ennuste</h1>

          <p class="mb-6">Hae paikkakunta ja katso 7 päivän sade-ennuste.</p>

          <v-text-field
            v-model="searchPhrase"
            label="Paikkakunta"
            placeholder="Esim. Pori"
            variant="outlined"
            color="success"
            clearable
          ></v-text-field>

          <v-list v-if="searchResults.length > 0" class="citylist mb-4">
            <v-list-item
              v-for="(city, index) in searchResults"
              :key="`city-${city.name}-${index}`"
              @click="selectCity(city)"
            >
              <v-list-item-title>
                {{ city.name }}
              </v-list-item-title>

              <v-list-item-subtitle>
                {{ city.admin1 ? city.admin1 + ', ' : '' }}
                {{ city.country }}
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>

          <v-alert v-if="weather.error" type="error" variant="tonal" class="mb-4">
            {{ weather.error }}
          </v-alert>

          <v-progress-linear
            v-if="weather.loading"
            indeterminate
            color="success"
            class="mb-4"
          ></v-progress-linear>

          <div class="d-flex align-center justify-space-between mb-4 flex-wrap ga-4">
            <h2 class="text-h5">{{ weather.city }}, {{ weather.country }}</h2>

            <v-btn
              color="primary"
              variant="flat"
              rounded="xl"
              class="takaisin-btn"
              @click="goToHome"
            >
              Takaisin
            </v-btn>
          </div>

          <v-row>
            <v-col
              v-for="day in weather.forecastDays.slice(0, 7)"
              :key="day.date"
              cols="12"
              sm="6"
              md="4"
            >
              <v-card class="forecast-card pa-4 h-100" variant="tonal">
                <div class="text-subtitle-1 font-weight-medium mb-3">
                  {{ formatDate(day.date) }}
                </div>

                <div class="rain-amount mb-3">{{ day.rainMm }} mm</div>

                <v-divider class="mb-3"></v-divider>

                <div class="forecast-row">
                  <span>Sateen todennäköisyys</span>
                  <strong>{{ day.rainProbability }} %</strong>
                </div>

                <div class="forecast-row">
                  <span>Sadetunnit</span>
                  <strong>{{ day.rainHours }} h</strong>
                </div>

                <div class="forecast-row">
                  <span>Lämpötila</span>
                  <strong>{{ day.minTemp }} °C / {{ day.maxTemp }} °C</strong>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useWeatherStore } from '@/stores/weather';

// Reititys ja säätiedot
const router = useRouter();
const weather = useWeatherStore();

// Hakukentän teksti
const searchPhrase = ref('');

// Hakutulokset listaan
const searchResults = ref([]);

// Timeout hakua varten
let searchTimer = null;

// Haetaan oletusennuste sivun latauksessa
onMounted(() => {
  weather.fetchForecast();
});

// Viive hakuihin ettei API:a kutsuta koko ajan
watch(searchPhrase, (value) => {
  clearTimeout(searchTimer);

  if (!value) {
    searchResults.value = [];
    return;
  }

  searchTimer = setTimeout(() => {
    searchCities();
  }, 500);
});

// Kaupunkien haku Open-Meteosta
const searchCities = async () => {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${searchPhrase.value}&count=10&language=fi&format=json`;

    const response = await fetch(url);
    const data = await response.json();

    searchResults.value = data.results || [];
  } catch (error) {
    console.log(error);
    searchResults.value = [];
  }
};

// Kaupungin valinta listasta
const selectCity = async (city) => {
  weather.setLocation(city);

  searchPhrase.value = '';
  searchResults.value = [];

  await weather.fetchForecast();
};

// Palataan etusivulle
function goToHome() {
  router.push({ name: 'home' });
}

// Päivämäärä suomalaiseksi
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fi-FI', {
    weekday: 'short',
    day: 'numeric',
    month: 'numeric'
  });
};
</script>
