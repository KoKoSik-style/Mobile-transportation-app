<script setup>
import { Search, ChevronRight } from 'lucide-vue-next'

const clients = [
  { name: 'БЦ «Горизонт»', contact: 'Иван Петров', phone: '+7 (999) 111-22-33', address: 'ул. Ленина, 42' },
  { name: 'Завод «Восток»', contact: 'Светлана Иванова', phone: '+7 (999) 444-55-66', address: 'Пролетарский пр., 7' },
  { name: 'Технопарк «Формула»', contact: 'Алексей Смирнов', phone: '+7 (999) 777-88-99', address: 'ул. Строителей, 15' }
]
</script>

<template>
  <div class="page">
    <header class="page-header">
      <h1>Клиенты</h1>
      <span class="count">13 клиентов</span>
    </header>

    <div class="search-bar">
      <Search size="20" color="#999" />
      <input type="text" placeholder="Поиск клиента..." />
    </div>

    <div class="stats-row">
      <div class="stat-box"><h2>12</h2><p>Активных</p></div>
      <div class="stat-box"><h2>8</h2><p>В работе</p></div>
      <div class="stat-box"><h2>186</h2><p>Заявок</p></div>
    </div>

    <div class="list">
      <div v-for="client in clients" :key="client.name" class="card client-card">
        <div class="client-info">
          <h3>{{ client.name }}</h3>
          <p class="contact">{{ client.contact }}</p>
          <p class="sub-text">{{ client.phone }}</p>
          <p class="sub-text">{{ client.address }}</p>
        </div>
        <ChevronRight size="20" color="#999" />
      </div>
    </div>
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
.client-card { display: flex; justify-content: space-between; align-items: center; }
.client-info h3 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
.contact { font-size: 14px; color: var(--text-main); font-weight: 500; }
.sub-text { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
</style>