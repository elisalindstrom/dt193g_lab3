import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import BookView from "@/views/BookView.vue";
import InfoView from "@/views/InfoView.vue";

// Applikationens tre routes
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            component: HomeView
        },
        {
            path: '/books',
            component: BookView
        },
        {
            path: '/info',
            component: InfoView
        }
    ]
});

export default router;