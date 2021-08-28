import '../bootstrap';

import {createApp} from "vue";
import {createRouter, createWebHistory} from "vue-router";
import homepage from "@/vue/pages/homepage";

const About = { template: '<div>dddd</div>' }
const notfound = { template: '<div>not found 404</div>' }

const routes = [
    { path: '/', component: homepage },
    { path: '/index', component: About },
    { path: '/:pathMatch(.*)*', component: notfound },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

const app = createApp({})

app.use(router)
app.mount('#app')
