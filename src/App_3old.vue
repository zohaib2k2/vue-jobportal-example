<script setup>
import { ref, onMounted } from 'vue';
    var name = ref("Zohaib Jobs portal");
    var status = ref('active');
    const tasks = ref(["Task on","Buy groceries","Complete Vue course"]);
    const link = ref("https://www.google.com");
    const newTask = ref("Swsws");

    const toggleStatus = () => {
      if(status.value === 'active') {
        status.value = 'inactive';
      } else if (status.value === 'inactive') {
        status.value = 'pending';
      } else {
        status.value = 'active';
      }
    }

    const addTask = () => {
      if(newTask.value.trim() !== '') {
        tasks.value.push(newTask.value);
        newTask.value = '';
      }
    }

    const deleteTask = (index) => {
      tasks.value.splice(index, 1);
      
    }

    // const fetchData = async () => {
    //   try {
    //     const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    //     const data = await response.json();
    //     console.log(data);
    //     tasks.value = data.map((task) => task.title);
    //   } catch (error) {
    //     console.error('Error fetching data:', error);
    //   }
    // }

    onMounted(async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();
        console.log(data);
        tasks.value = data.map((task) => task.title);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    });

    const deleteData = () => {
      // keep the first 5 tasks
      tasks.value = [];
    }

</script>


<template>
  <h1>{{ name }}</h1>

  <p v-if="status === 'active'">User is active</p>
  <p v-else-if="status === 'pending'">User is pending in queue</p>
  <p v-else>User is inactive</p>

  <form @submit.prevent="addTask">
    <label for="newTask" class="tast-parm">Add Task</label>
    <input class="ambient-input" type="text" id="newTask" name="newTask" v-model="newTask" />
    <button type="submit" class="ambient-button">Submit</button>
  </form>

  <span>
  <!-- <button v-on:click="fetchData">getdata</button>  -->
  <button v-on:click="deleteData">Delete Data</button>
  </span>

  <h3 class="tast-heading">Tasks:</h3>
  <ul>
    <li v-for="(task, index) in tasks" :key="tesk">
      <span>
        {{ task }}
      </span>
      <button v-on:click="deleteTask(index)" class="deletebutton">x</button>
    </li>
  </ul>

  <a :href="link">Go to google.</a>

  <!-- <button v-on:click="toggleStatus">Change status</button> -->
   <br>
  <button @click="toggleStatus" class ="ambient-button">Change status</button>


</template>

<style scoped>
  .deletebutton {
    background: rgb(243, 90, 35);
    color: white;
    border: 2px solid rgb(126, 13, 255);
    border-radius:30%;
    width: 20px;
    height: 20px;
    cursor: pointer;
    margin-left: 10px;
  }
  .tast-parm {
    font-weight: bold;
    color: rgb(97, 247, 142);
    padding-left: 5px;
    margin: 5px;
  }
  .tast-heading {
    color: rgb(247, 97, 97);
  }
  h1 {
    color: rgb(97, 142, 247);
  }

  input {
    padding: 5px;
    margin: 5px;
    border-radius: 5px;
    border: 1px solid gray;
  }
  
  .ambient-button {
    font-family:system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    padding: 9px 10px;
    background: #004aaa;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .ambient-button:hover {
    box-shadow: 0 0 20px rgba(3, 243, 251, 0.704);
    transform: translateY(-3px);
  }

  .ambient-input {
  padding: 5px 8px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  transition: all 0.3s ease;
  background: #ffffff;
}

.ambient-input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1),
              0 0 20px rgba(59, 130, 246, 0.3);
  transform: translateY(-1px);
}

.ambient-input:hover:not(:focus) {
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
  border-color: #9ca3af;
}
</style>