import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'


// 全局注册组件库
import AgarUI from "../../../storehouse/index.js";
import "../../../storehouse/theme/src/index.scss"

const app = createApp(App);
app.use(AgarUI);
app.use(router)
app.mount("#app");