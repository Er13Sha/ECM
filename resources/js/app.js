import './bootstrap';
import "quasar/dist/quasar.prod.css";
import {createApp} from "vue";
import {Notify, Quasar} from 'quasar';
import langRu from 'quasar/lang/ru'
import emitter from '@/utils/mitt';
window.emitter = emitter;

import VueSocketIO from 'vue-3-socket.io'

import middleware from '@/utils/middleware.js'
import '@/utils/interceptors.js';
import '@/store/subscriber.js';

import store from '@/store';
store.dispatch('auth/attempt', localStorage.getItem('token'))

import moment from 'moment';
import 'moment/dist/locale/ru'
moment.locale('ru')

import { createI18n } from 'vue-i18n'
import ru from "./lang/ru.js";
const i18n = createI18n({
    locale: 'ru',
    messages: {
        ru: ru
    }
})
// Import icon libraries
import "@quasar/extras/material-icons/material-icons.css";
import '../css/app.scss';

import App from "./layouts/App.vue";
import router from './router/routes';
import LeaderLineVue from 'leader-line-vue';

middleware(router)

const vSocket = new VueSocketIO({
    debug: false,
    connection: import.meta.env.VITE_SOCKET_URL || 'http://127.0.0.1:3000',
});

const myApp = createApp(App);

myApp.config.globalProperties.$moment = moment
myApp.config.globalProperties.$emitter = emitter;
myApp.use(LeaderLineVue)

myApp.use(store);

myApp.use(Quasar, {
    lang: langRu,
    plugins: {
        Notify
    },
    config: {
        notify: { /* look at QuasarConfOptions from the API card */ }
    }
});

myApp.use(router);
myApp.use(i18n);
myApp.use(vSocket);
myApp.mount('#app')
