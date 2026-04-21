<template>
  <nav class="navbar">
    <!-- Left: App Name -->
    <div class="navbar-left">
      <span class="app-name">Crypto Dashboard</span>
    </div>

    <!-- Center: Navigation Links -->
    <ul class="navbar-links">
      <li><router-link to="/" exact-active-class="active">Home</router-link></li>
      <li><router-link to="/market" exact-active-class="active">Market</router-link></li>
      <li><router-link to="/strategy" exact-active-class="active">Strategy</router-link></li>
    </ul>

    <!-- Right: User Avatar -->
    <div class="navbar-right">
      <span class="username">Innocent</span>
      <div class="avatar">I</div>
    </div>

    <!-- Mobile Menu Button -->
    <div class="mobile-menu-button" @click="toggleMenu">
      <span v-if="!menuOpen">&#9776;</span>
      <span v-else>&times;</span>
    </div>

    <!-- Mobile Menu -->
    <ul class="mobile-menu" v-if="menuOpen">
      <li><router-link to="/" @click="menuOpen=false">Home</router-link></li>
      <li><router-link to="/market" @click="menuOpen=false">Market</router-link></li>
      <li><router-link to="/strategy" @click="menuOpen=false">Strategy</router-link></li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  data() {
    return {
      menuOpen: false
    };
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    }
  }
};
</script>

<style scoped>
/* Navbar container */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1e1e2f; /* Dark blue-gray */
  color: white;
  padding: 0 20px;
  height: 60px;
  position: relative;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  font-family: 'Arial', sans-serif;
}

/* Left: App Name */
.navbar-left .app-name {
  font-size: 1.5rem;
  font-weight: bold;
}

/* Center: Links */
.navbar-links {
  list-style: none;
  display: flex;
  gap: 30px;
  margin: 0;
  padding: 0;
}

.navbar-links li a {
  text-decoration: none;
  color: white;
  font-weight: 500;
  padding: 5px 0;
  transition: color 0.3s, border-bottom 0.3s;
}

.navbar-links li a:hover {
  color: #ffd700; /* Gold accent */
  border-bottom: 2px solid #ffd700;
}

.navbar-links li a.active {
  color: #ffd700;
  border-bottom: 2px solid #ffd700;
}

/* Right: User Info */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.navbar-right .username {
  font-weight: 500;
}

.navbar-right .avatar {
  width: 35px;
  height: 35px;
  background-color: #ffd700;
  color: #1e1e2f;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

/* Mobile menu button */
.mobile-menu-button {
  display: none;
  font-size: 1.8rem;
  cursor: pointer;
}

/* Mobile menu */
.mobile-menu {
  display: none;
  flex-direction: column;
  position: absolute;
  top: 60px;
  left: 0;
  width: 100%;
  background-color: #1e1e2f;
  list-style: none;
  margin: 0;
  padding: 10px 0;
}

.mobile-menu li a {
  padding: 10px 20px;
  display: block;
  color: white;
  text-decoration: none;
  transition: background 0.3s;
}

.mobile-menu li a:hover {
  background-color: #2c2c44;
}

/* Responsive */
@media screen and (max-width: 768px) {
  .navbar-links {
    display: none;
  }
  .mobile-menu-button {
    display: block;
  }
  .mobile-menu {
    display: flex;
  }
}
</style>
