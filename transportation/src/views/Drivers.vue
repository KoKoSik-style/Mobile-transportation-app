<script setup>
import { Search, MessageSquare, Phone, Plus } from 'lucide-vue-next'

const drivers = [
  { name: 'Алексей Смирнов', status: 'В сети', phone: '+7 (999) 123-45-67', car: 'Kia Rio • A123BC' },
  { name: 'Дмитрий Волков', status: 'В рейсе', phone: '+7 (999) 234-56-78', car: 'Skoda Octavia • B456CD' },
  { name: 'Сергей Морозов', status: 'Оффлайн', phone: '+7 (999) 345-67-89', car: 'Toyota Camry • E789FG' }
]
</script>

<template>
  <div class="page">
    <header class="page-header">
      <h1>Водители</h1>
      <span class="count">16 водителей</span>
    </header>

    <div class="search-bar">
      <Search size="20" color="#999" />
      <input type="text" placeholder="Поиск водителя..." />
    </div>

    <div class="stats-row">
      <div class="stat-box"><h2>12</h2><p>В сети</p></div>
      <div class="stat-box"><h2>4</h2><p>В рейсе</p></div>
      <div class="stat-box"><h2>2</h2><p>Оффлайн</p></div>
    </div>

    <div class="list">
      <div v-for="driver in drivers" :key="driver.name" class="card driver-card">
        <div class="driver-avatar">{{ driver.name.charAt(0) }}</div>
        <div class="driver-info">
          <h3>{{ driver.name }}</h3>
          <p class="status-text">{{ driver.status }}</p>
          <p class="sub-text">{{ driver.phone }}</p>
          <p class="sub-text">{{ driver.car }}</p>
        </div>
        <div class="actions">
          <button class="action-btn"><MessageSquare size="18" /></button>
          <button class="action-btn"><Phone size="18" /></button>
        </div>
      </div>
    </div>

    <button class="btn-fixed">
      <Plus size="20" /> Добавить водителя
    </button>
  </div>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
h1 { font-size: 24px; font-weight: 600; }
.count { color: var(--text-muted); font-size: 14px; }
.search-bar { display: flex; align-items: center; background: var(--bg-card); padding: 12px 16px; border-radius: 12px; gap: 12px; margin-bottom: 20px; border: 1px solid var(--border-color); }
.search-bar input { border: none; outline: none; flex: 1; font-size: 16px; background: transparent; color: var(--text-main); }
.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
.stat-box { background: var(--bg-card); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid var(--border-color); }
.stat-box h2 { font-size: 24px; font-weight: 600; }
.stat-box p { font-size: 12px; color: var(--text-muted); }
.list { display: flex; flex-direction: column; gap: 12px; }
.card { background: var(--bg-card); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color); }
.driver-card { display: flex; gap: 16px; align-items: flex-start; }
.driver-avatar { width: 48px; height: 48px; background: var(--bg-main); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 600; color: var(--text-muted); border: 1px solid var(--border-color); }
.driver-info { flex: 1; }
.driver-info h3 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.status-text { font-size: 12px; margin-bottom: 4px; font-weight: 500; }
.status-text.в-сети { color: #000; }
.status-text.в-рейсе { color: #666; }
.status-text.оффлайн { color: #999; }
.sub-text { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
.actions { display: flex; flex-direction: column; gap: 8px; }
.action-btn { background: var(--bg-main); border: 1px solid var(--border-color); width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text-main); }
.btn-fixed { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); width: calc(100% - 32px); max-width: 400px; background: #000; color: #fff; padding: 16px; border: none; border-radius: 12px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 99; }
</style>