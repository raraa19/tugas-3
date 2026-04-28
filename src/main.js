// src/main.js

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Global styles
// Tailwind CSS + CSS Variables (shadcn/ui)
import './assets/globals.css'

// Buat instance Vue app
const app = createApp(App)

// Gunakan plugin
app.use(createPinia())
app.use(router)

// Mount ke #app
app.mount('#app')