import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import VueCropper from 'vue-cropper';
import 'vue-cropper/dist/index.css'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
const app = createApp(App)
app.use(VueCropper)
app.use(Antd)

app.mount('#app')
