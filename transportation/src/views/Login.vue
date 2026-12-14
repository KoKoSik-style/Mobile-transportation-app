<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const phone = ref('')
const password = ref('')
const handleLogin = () => router.push('/')
</script>

<template>
  <div class="login-page">
    <div class="logo-area">
      <div class="logo">R10</div>
      <span class="logo-text">Управление перевозками</span>
    </div>
    
    <h1>Всё начинается<br>с маршрута.</h1>
    <p class="subtitle">Управляйте поездками,<br>корректируйте маршруты.</p>
    
    <form @submit.prevent="handleLogin" class="login-form">
      <div class="input-group">
        <label>Рабочий номер</label>
        <input v-model="phone" type="text" placeholder="+7 (999) 123-45-67" />
      </div>
      <div class="input-group">
        <label>Пароль</label>
        <input v-model="password" type="password" placeholder="••••••••" />
      </div>
      <button type="submit" class="btn-primary">Войти</button>
    </form>
    
    <div class="footer-links">
      <a href="#">Забыли пароль?</a>
      <a href="#">Связаться с администратором →</a>
    </div>
  </div>
</template>

<style scoped>
.login-page { max-width: 400px; width: 100%; padding: 24px; }
.logo-area { display: flex; align-items: center; gap: 12px; margin-bottom: 40px; }
.logo { font-size: 20px; font-weight: bold; background: #000; color: #fff; padding: 4px 8px; border-radius: 6px; }
.logo-text { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
h1 { font-size: 32px; line-height: 1.2; margin-bottom: 16px; font-weight: 600; }
.subtitle { color: var(--text-muted); margin-bottom: 32px; line-height: 1.5; }
.login-form { display: flex; flex-direction: column; gap: 16px; }
.input-group { display: flex; flex-direction: column; gap: 8px; }
.input-group label { font-size: 14px; font-weight: 500; }
.input-group input { padding: 14px; border: 1px solid var(--border-color); border-radius: 8px; font-size: 16px; outline: none; background: transparent; }
.input-group input:focus { border-color: var(--text-main); }
.footer-links { display: flex; flex-direction: column; gap: 12px; margin-top: 24px; font-size: 14px; text-align: center; }
.footer-links a { color: var(--text-muted); text-decoration: none; }
</style>