<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import Sidebar from './components/Sidebar.vue'
import logo from './assets/Logo.png'

const route = useRoute()
const isSidebarOpen = ref(false)

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const closeSidebar = () => {
  isSidebarOpen.value = false
}
</script>

<template>
  <div class="app-container" :class="{ 'login-layout': route.path === '/login' }">

    <header v-if="route.path !== '/login'" class="mobile-header">
      <button class="burger-btn" @click="toggleSidebar" aria-label="Открыть меню">
        <Menu size="24" color="#000" />
      </button>
      <div class="mobile-logo">
        <img :src="logo" alt="Логотип Сайта" />
      </div>
      <div class="mobile-header-spacer"></div>
    </header>

    <Sidebar
      v-if="route.path !== '/login'"
      :is-open="isSidebarOpen"
      @close="closeSidebar"
      class="sidebar-container"
    />

    <div
      v-if="isSidebarOpen"
      class="overlay"
      @click="closeSidebar"
    ></div>

    <main class="main-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow-x: hidden;
  -webkit-text-size-adjust: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
}

:root {
  --bg-main: #f5f5f5;
  --bg-card: #ffffff;
  --text-main: #111111;
  --text-muted: #888888;
  --border-color: #e5e5e5;
}

.app-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: var(--bg-main);
  position: relative;
}

/* Основной контент для внутренних страниц */
.main-content {
  flex: 1;
  min-width: 0;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: clamp(16px, 2.5vw, 28px);
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* ===== Страница входа ===== */
.login-layout {
  padding: 0;
  justify-content: stretch;
  align-items: stretch;
}

.login-layout .main-content {
  max-width: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  display: block;
}

/* ===== Десктоп ===== */
@media (min-width: 769px) {
  .mobile-header { display: none; }
  .overlay { display: none; }

  .sidebar-container {
    position: sticky;
    top: 0;
    height: 100vh;
    flex-shrink: 0;
  }
}

/* ===== Мобильный ===== */
@media (max-width: 768px) {
  .app-container {
    flex-direction: column;
  }

  .mobile-header {
    display: grid;
    grid-template-columns: 32px 1fr 32px;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: #fff;
    border-bottom: 1px solid var(--border-color);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .burger-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mobile-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 0;
  }

  .mobile-logo img {
    max-height: 32px;
    max-width: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    display: block;
  }

  .mobile-header-spacer {
    width: 32px;
  }

  .main-content {
    padding: 16px;
    padding-bottom: 32px;
    max-width: 100%;
  }

  /* На мобилке вход тоже на всю ширину */
  .login-layout .main-content {
    max-width: 100%;
    padding: 0;
  }
}

@media (max-width: 360px) {
  .mobile-header { padding: 10px 12px; }
  .mobile-logo img { max-height: 26px; }
  .main-content { padding: 12px; padding-bottom: 24px; }
}

@media (min-width: 1200px) {
  .main-content { max-width: 1100px; padding: 32px; }
  .login-layout .main-content { max-width: 100%; padding: 0; }
}
</style>