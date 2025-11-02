import {createApp} from 'vue'
import './style.css'
import './utils/gt4.js'
import App from './App.vue'
import router from "@/router";
import {store} from "@/store/store";
import ElementPlusPlugin from "@/plugins/element-plus";
import axios from 'axios'
import Nprogress from 'nprogress'
import 'nprogress/nprogress.css'


Nprogress.configure({showSpinner: false, ease: 'ease', speed: 500})
Nprogress.start()

/**
 * 无需在这块结束，会在路由中间件中结束此块内容
 * */
const app = createApp(App)

function getServerConfig() {
    axios.defaults.baseURL = process.env.NODE_ENV !== 'development' ? "http://127.0.0.1:18888" : window.location.protocol + "//" + window.location.host
}

getServerConfig()
app.use(ElementPlusPlugin)
    .use(router)
    .use(store)
    .mount('#app')





