<template>
  <v-container class="fill-height d-flex align-center justify-center py-12">
    <v-row class="w-100" justify="center" align="stretch">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card
          class="feature-card d-flex flex-column justify-space-between mx-auto pa-2"
          rounded="xl"
          elevation="8"
        >
          <v-card-item class="text-center">
            <v-card-title class="text-h5"> Sade-ennuste </v-card-title>

            <v-icon size="56" color="primary" class="my-6"> mdi-weather-partly-rainy </v-icon>

            <v-card-subtitle class="text-wrap">
              Hae paikkakunta ja katso 7 päivän sade-ennuste.
            </v-card-subtitle>
          </v-card-item>

          <v-card-actions class="px-4 pb-4">
            <v-btn color="primary" variant="flat" rounded="xl" block @click="goToForecast">
              Avaa ennuste
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card
          class="feature-card d-flex flex-column justify-space-between mx-auto pa-2"
          rounded="xl"
          elevation="8"
        >
          <v-card-item class="text-center">
            <v-card-title class="text-h5"> Lisätiedot </v-card-title>

            <v-icon size="56" color="secondary" class="my-6"> mdi-information-outline </v-icon>

            <v-card-subtitle class="text-wrap">
              Lue lisää sovelluksesta, sen tekijästä ja käytöstä.
            </v-card-subtitle>
          </v-card-item>

          <v-card-actions class="px-4 pb-4">
            <v-btn color="secondary" variant="flat" rounded="xl" block @click="goToDetails">
              Avaa lisätiedot
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

// Siirrytään ennustesivulle
function goToForecast() {
  router.push({ name: 'forecast' });
}

// Siirrytään lisätietosivulle
function goToDetails() {
  router.push({ name: 'details' });
}
</script>
