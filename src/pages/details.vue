<template>
  <v-container class="d-flex h-100 align-center justify-center py-8">
    <v-card class="about-card pa-6 pa-md-8" elevation="8" rounded="xl">
      <v-row align="center">
        <v-col cols="12" md="5" class="d-flex flex-column align-center justify-center">
          <div class="profile-box">
            <v-img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
              alt="Profiilikuva"
              class="profile-image"
              cover
            ></v-img>
          </div>

          <h2 class="profile-name mt-6">Tuomas Alanko</h2>
        </v-col>

        <v-col cols="12" md="7">
          <div class="about-content">
            <p class="about-label">Lisätiedot</p>

            <h2 class="about-subtitle">Sovelluksen kuvaus</h2>
            <p class="about-text">
              Tämä sade-ennustesovellus on tehty Vue 3:lla ja Vuetifyllä. Sovelluksessa voi hakea
              paikkakunnan ja tarkastella sen 7 päivän sade-ennustetta.
            </p>

            <h2 class="about-subtitle">Mitä sovellus näyttää?</h2>
            <p class="about-text">
              Ennusteessa näytetään päivittäinen sademäärä, sateen todennäköisyys, sadetunnit sekä
              päivän alin ja ylin lämpötila. Sää- ja paikkatiedot haetaan Open-Meteon rajapinnoista.
            </p>

            <h2 class="about-subtitle">Käyttöohje</h2>
            <p class="about-text">
              Avaa sade-ennustesivu, kirjoita hakukenttään paikkakunnan nimi ja valitse sopiva
              hakutulos listasta. Ennuste päivittyy valitun paikkakunnan mukaan.
            </p>

            <div class="d-flex justify-center mt-6">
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
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

// Palataan etusivulle
function goToHome() {
  router.push({ name: 'home' });
}
</script>
