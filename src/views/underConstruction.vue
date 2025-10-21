<!-- vue View about page under construction -->
<script setup>
import { RouterLink } from 'vue-router';
import logo from '@/assets/img/under_construction_logo.png';
</script>
<template>
    <!-- A view for pages currently in development (under construction) -->
    <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
        <div class="bg-white p-8 pl-32 rounded-lg shadow-md text-center">
            <RouterLink class="flex flex-shrink-0 items-center mr-4" to="/">
              <img class="text-center p-8 pl-16 " v-bind:src="logo" alt="Vue Jobs" />
              <span class="hidden md:block text-white text-2xl font-bold ml-2"
                >Vue Jobs</span
              >
            </RouterLink>
            <h1 class="text-4xl font-bold mb-4">Page Under Construction</h1>
            <p class="text-lg mb-6">We're working hard to bring you this feature. Stay tuned!</p>
            <RouterLink to="/" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Go Back Home
            </RouterLink>
        </div>
    </div>

</template>