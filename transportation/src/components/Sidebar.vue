<script setup>
import { useRouter } from 'vue-router'
import { LayoutDashboard, FileText, Map, Users, UserCircle, LogOut, X } from 'lucide-vue-next'

const router = useRouter()

defineProps({
  isOpen: Boolean
})
const emit = defineEmits(['close'])

const handleLogout = () => {
  emit('close')
  router.push('/login')
}
</script>

<template>
  <aside class="sidebar" :class="{ 'is-open': isOpen }">
    <div class="sidebar-header">
      <div class="logo-area">
        <div class="logo">
          <img src="../assets/Logo.png" alt="Логотип сайта" />
        </div>
        <span class="logo-text">Управление<br>перевозками</span>
      </div>
      <button class="close-btn" @click="emit('close')">
        <X size="24" color="#fff" />
      </button>
    </div>

    <nav class="nav-menu">
      <router-link to="/" class="nav-item" @click="emit('close')">
        <LayoutDashboard size="20" /> Дашборд
      </router-link>
      <router-link to="/orders" class="nav-item" @click="emit('close')">
        <FileText size="20" /> Заявки <span class="badge">24</span>
      </router-link>
      <router-link to="/trips" class="nav-item" @click="emit('close')">
        <Map size="20" /> Рейсы <span class="badge">12</span>
      </router-link>
      <router-link to="/drivers" class="nav-item" @click="emit('close')">
        <Users size="20" /> Водители
      </router-link>
      <router-link to="/clients" class="nav-item" @click="emit('close')">
        <UserCircle size="20" /> Клиенты
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="user-profile" @click="handleLogout">
        <div class="avatar">М</div>
        <div class="user-info">
          <span class="name">Мария Иванова</span>
          <span class="role">Администратор</span>
        </div>
        <LogOut size="18" class="logout-icon" />
      </div>
      <div class="version">Версия 1.0.0.12</div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 280px;
  background: #000;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 24px 20px;
  flex-shrink: 0;
  z-index: 1000;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .sidebar.is-open {
    transform: translateX(0);
  }
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;
}

.close-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
}

@media (max-width: 768px) {
  .close-btn { display: block; }
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 40px;
  height: 40px;
  background: #fff;
  color: #000;
  padding: 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.logo-text {
  font-size: 12px;
  color: #999;
  line-height: 1.2;
  text-transform: uppercase;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  color: #999;
  text-decoration: none;
  border-radius: 8px;
  font-size: 15px;
  transition: 0.2s;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: #222;
  color: #fff;
}

.badge {
  margin-left: auto;
  background: #333;
  color: #fff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
}

.sidebar-footer {
  margin-top: auto;
  border-top: 1px solid #222;
  padding-top: 20px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.avatar {
  width: 40px;
  height: 40px;
  background: #333;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.user-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.name { font-size: 14px; font-weight: 500; }
.role { font-size: 12px; color: #999; }
.logout-icon { color: #666; }
.version { font-size: 11px; color: #444; margin-top: 16px; text-align: right; }
</style>