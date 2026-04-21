<template>
  <nav class="navbar">
    <div class="logo">CryptoApp</div>
    <ul class="nav-links">
      <li><router-link to="/" exact>Dashboard</router-link></li>
      <li><router-link to="/livechart">Live Chart</router-link></li>
      <li><router-link to="/prediction">Prediction</router-link></li>
    </ul>
  </nav>
</template>

<script>
export default { name: 'Navbar' }
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  background-color: #0f172a;
  color: white;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-links a.router-link-active {
  color: #3b82f6;
  font-weight: bold;
}
</style>
