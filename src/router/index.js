/**
 * router/index.js
 *
 * Manual route definitions.
 */

import IndexPage from '@/pages/index.vue';
import ForecastPage from '@/pages/forecast.vue';
import DetailsPage from '@/pages/details.vue';
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  //
  {
    path: '/',
    name: 'home',
    component: IndexPage,
    meta: {
      title: 'Etusivu'
    }
  },
  // Forecast page
  {
    path: '/forecast',
    name: 'forecast',
    component: ForecastPage,
    meta: {
      title: 'Sade-ennuste'
    }
  },
  // Details page
  {
    path: '/details',
    name: 'details',
    component: DetailsPage,
    meta: {
      title: 'Lisätiedot'
    }
  },
  // 404 route - catch all unmatched routes and redirect to home
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

router.beforeEach((to, from, next) => {
  window.scrollTo(0, 0);
  next();
});

router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err);
    } else {
      console.log('Reloading page to fix dynamic import error');
      localStorage.setItem('vuetify:dynamic-reload', 'true');
      location.assign(to.fullPath);
    }
  } else {
    console.error(err);
  }
});

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload');
});

export default router;
