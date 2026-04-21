<template>
  <div>
    <!-- Hamburger button -->
    <button class="hamburger" @click="toggleSidebar">☰</button>

    <!-- Sidebar -->
    <aside :class="['sidebar', { open: isOpen }]">
      <ul>
        <li>Dashboard</li>
        <li>Live Chart</li>
        <li>Predictions</li>
        <li>Settings</li>
      </ul>
    </aside>

    <!-- Overlay for mobile -->
    <div v-if="isOpen" class="overlay" @click="toggleSidebar"></div>
  </div>
</template>

<script>
export default {
  name: "Sidebar",
  data() {
    return {
      isOpen: false
    }
  },
  methods: {
    toggleSidebar() {
      this.isOpen = !this.isOpen;
    }
  }
}
</script>

<style scoped>
/* Hamburger button */
.hamburger {
  font-size: 1.5rem;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  margin: 1rem;
}

/* Sidebar default */
.sidebar {
  position: relative;
  top: 0;
  left: -160px; /* hidden by default */
  width: 180px;
  height: 100vh;
  background-color: #1e293b;
  padding: 1rem;
  transition: left 0.3s ease;
  color: white;
  z-index: 1000;
}

/* Sidebar open */
.sidebar.open {
  left: 0;
}

/* Overlay behind sidebar */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  z-index: 900;
}

/* Sidebar links */
.sidebar ul {
  list-style: none;
  padding: 0;
}
.sidebar ul li {
  margin-bottom: 1rem;
  cursor: pointer;
}
.sidebar ul li:hover {
  color: #3b82f6;
}
</style>
