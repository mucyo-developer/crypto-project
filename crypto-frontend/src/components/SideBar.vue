<template>
  <aside :class="['sidebar', { open: isOpen }]">
    <ul>
      <li><router-link to="/" exact @click.native="closeSidebar">Dashboard</router-link></li>
      <li><router-link to="/livechart" @click.native="closeSidebar">Live Chart</router-link></li>
      <li><router-link to="/prediction" @click.native="closeSidebar">Prediction</router-link></li>
    </ul>
    <button class="toggle-btn" @click="toggleSidebar">☰</button>
  </aside>
</template>

<script>
export default {
  name: 'Sidebar',
  data() { return { isOpen: true } },
  methods: {
    toggleSidebar() { this.isOpen = !this.isOpen },
    closeSidebar() { if(window.innerWidth <= 768) this.isOpen = false }
  }
}
</script>

<style scoped>
.sidebar {
  width: 180px;
  background-color: #1e293b;
  height: 100vh;
  padding: 1rem;
  transition: all 0.3s ease;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar ul li {
  margin-bottom: 1rem;
}

.sidebar ul li a {
  color: white;
  text-decoration: none;
}

.toggle-btn {
  display: none;
}

@media(max-width: 768px) {
  .sidebar { position: fixed; left: -180px; top: 0; z-index: 1000; }
  .sidebar.open { left: 0; }
  .toggle-btn { display: block; position: fixed; top: 1rem; left: 1rem; z-index: 1001; }
}
</style>
