<script>
export default {
  data() {
    return {
      name: "Zohaib Jobs portal",
      status: 'freezed',
      tasks: ["Task on","Buy groceries","Complete Vue course"],
      link: "https://www.google.com",
    };
   
  },
  methods: {
        toggleStatus() {
          if(this.status === 'active') {
            this.status = 'inactive';
          } else if (this.status === 'inactive') {
            this.status = 'pending';
          } else {
            this.status = 'active';
          }
        }
      }
};
</script>

<template>

  <h1>{{ name }}</h1>

  <p v-if="status === 'active'">User is active</p>
  <p v-else-if="status === 'pending'">User is pending in queue</p>
  <p v-else>User is inactive</p>

  <h3>Tasks:</h3>
  <ul>
    <li v-for="task in tasks" :key="task">
      - {{ task }}
    </li>
  </ul>

  <a :href="link">Go to google.</a>

  <!-- <button v-on:click="toggleStatus">Change status</button> -->
  <button @click="toggleStatus">Change status</button>


</template>

<style scoped>
  h1 {
    color: rgb(97, 142, 247);
  }

</style>