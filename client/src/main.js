Text file: main.js
Latest content with line numbers:
1	import { createApp } from 'vue'
2	import { createPinia } from 'pinia'
3	import App from './App.vue'
4	import router from './router'
5	import './assets/main.css'
6	import axios from 'axios'
7	
8	axios.defaults.baseURL = import.meta.env.VITE_API_BASE || ''
9	
10	const app = createApp(App)
11	app.use(createPinia())
12	app.use(router)
13	app.mount('#app')
14	