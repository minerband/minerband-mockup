import '../bootstrap';

import {createApp} from "vue";
import {createRouter, createWebHistory} from "vue-router";
import homepage from "../vue/pages/homepage";
import hash from "../vue/pages/hash";
import error from "../vue/pages/error";

const routes = [
    { path: '/', component: homepage },
    { path: '/hash', component: hash },
    { path: '/:pathMatch(.*)*', component: error },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

const app = createApp({})

app.use(router)
app.mount('#app')
