import '../bootstrap';

import {createApp} from "vue";
import {createRouter, createWebHistory} from "vue-router";
import homepage from "../vue/pages/homepage";
import calculator from "../vue/pages/calculator";
import error from "../vue/pages/error";
import contact from "../vue/pages/contact";
import download from "../vue/pages/download";
import blog from "../vue/pages/blog";
import login from "../vue/pages/login";
import signup from "../vue/pages/signup";

const routes = [
    {path: '/', component: homepage},
    {path: '/calculator', component: calculator},
    {path: '/contact', component: contact},
    {path: '/download', component: download},
    {path: '/blog', component: blog},
    {path: '/login', component: login},
    {path: '/signup', component: signup},
    {path: '/:pathMatch(.*)*', component: error},
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        // always scroll to top
        return { top: 0 }
    },
})

const app = createApp({})

app.use(router)
app.mount('#app')
