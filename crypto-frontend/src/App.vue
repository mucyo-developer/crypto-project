<template>
  <div class="app">

    <!-- Top Header -->
    <header class="header">
      <h2>🚀 Crypto AI</h2>
    </header>

    <!-- Main Content -->
    <main class="content">
      <router-view />
    </main>

    <!-- Bottom Navigation -->
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">Dashboard</router-link>
      <router-link to="/livechart" class="nav-item">Live</router-link>
      <router-link to="/prediction" class="nav-item">Predict</router-link>
    </nav>

  </div>
</template>

<style>
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #0f172a;
  color: white;
}

.header {
  text-align: center;
  padding: 15px;
  background: #1e293b;
}

.content {
  flex: 1;
  overflow-y: auto;
  padding: 15px;
}

.bottom-nav {
  display: flex;
  justify-content: space-around;
  background: #1e293b;
  padding: 10px 0;
}

.nav-item {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
}

.router-link-active {
  color: #38bdf8;
  font-weight: bold;
}
</style>
