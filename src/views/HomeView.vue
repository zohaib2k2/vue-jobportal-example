<script setup>

import Hero from '@/components/Hero.vue';
import HomeCards from '@/components/HomeCards.vue';
import JobListings from '@/components/JobListings.vue';

</script>

<template>

  <Hero title="Become a Vue dev." subtitle="Find jobs based on your skills."/>
  <HomeCards />
  <JobListings :limit="3" :showButton="true"/>
  
</template>