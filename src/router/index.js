

import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";

import JobView from "@/views/JobView.vue";
import JobsView from "@/views/JobsView.vue";
import EditJobView from "@/views/EditJobView.vue";
import NotFoundView from "@/views/NotFoundView.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {   path: "/",
            name: "home",
            component: HomeView 
        },

        {
            path: "/jobs",
            name: "jobs",
            component: JobsView
        },
        {
            path: "/about",
            name: "about",
            component: () => import("../views/AboutView.vue"),
        },
        {
            path: "/jobs/:id",
            name: "job",
            component: JobView,
        },
        {
            path: "/jobs/add",
            name: "add-job",
            component: () => import("../views/AddJobView.vue"),
        },
        {
            path: "/jobs/edit/:id",
            name: "edit-job",
            component: EditJobView,
        },
        {
            path: "/jobs/delete/:id",
            name: "delete-job",
            component: () => import("../views/underConstruction.vue"),
        },
        
        {
            path: "/:catchAll(.*)",
            name: "not-found",
            component: NotFoundView,
        },


    ],
});

export default router;