import { createApp } from 'vue'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import './assets/style.css'
import App from './App.vue'
import router from './router/index.js'
import { pinia } from './stores/pinia.js'

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(Antd)
app.mount('#app')