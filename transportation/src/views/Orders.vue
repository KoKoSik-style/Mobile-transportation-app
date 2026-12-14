<script setup>
import { Search, Plus } from 'lucide-vue-next'

const orders = [
  { id: '284', client: 'БЦ «Горизонт»', from: 'ул. Ленина, 42', to: 'ЖК «Северный»', time: '08:30', status: 'Новый', date: '14 окт' },
  { id: '283', client: 'Завод «Восток»', from: 'Пролетарский пр., 7', to: 'ул. Строителей, 15', time: '09:15', status: 'В работе', date: '14 окт' }
]
</script>

<template>
  <div class="page">
    <header class="page-header">
      <h1>Заявки</h1>
      <span class="count">24 заявки</span>
    </header>

    <div class="search-bar">
      <Search size="20" color="#999" />
      <input type="text" placeholder="Поиск..." />
    </div>

    <div class="filters">
      <button class="filter-btn active">Все</button>
      <button class="filter-btn">В работе</button>
      <button class="filter-btn">Завершенные</button>
    </div>

    <div class="list">
      <div v-for="order in orders" :key="order.id" class="card">
        <div class="card-header">
          <span class="card-id">№ {{ order.id }}</span>
          <span class="badge-black">{{ order.status }}</span>
        </div>
        <h3 class="card-title">{{ order.client }}</h3>
        <p class="card-text">Откуда: {{ order.from }}</p>
        <p class="card-text">Куда: {{ order.to }}</p>
        <div class="card-footer">
          <span>{{ order.time }}</span>
          <span>{{ order.date }}</span>
        </div>
      </div>
    </div>

    <button class="btn-fixed">
      <Plus size="20" /> Создать заявку
    </button>
  </div>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
h1 { font-size: 24px; font-weight: 600; }
.count { color: var(--text-muted); font-size: 14px; }
.search-bar { display: flex; align-items: center; background: var(--bg-card); padding: 12px 16px; border-radius: 12px; gap: 12px; margin-bottom: 16px; border: 1px solid var(--border-color); }
.search-bar input { border: none; outline: none; flex: 1; font-size: 16px; background: transparent; color: var(--text-main); }
.filters { display: flex; gap: 8px; margin-bottom: 24px; overflow-x: auto; padding-bottom: 4px; }
.filter-btn { padding: 8px 16px; border-radius: 20px; border: 1px solid var(--border-color); background: transparent; white-space: nowrap; cursor: pointer; color: var(--text-muted); }
.filter-btn.active { background: #000; color: #fff; border-color: #000; }
.list { display: flex; flex-direction: column; gap: 12px; }
.card { background: var(--bg-card); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color); }
.card-header { display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center; }
.card-id { font-weight: 600; font-size: 14px; }
.card-title { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
.card-text { font-size: 14px; color: var(--text-muted); margin-bottom: 4px; }
.card-footer { display: flex; justify-content: space-between; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border-color); font-size: 14px; font-weight: 500; }

.btn-fixed { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); width: calc(100% - 32px); max-width: 400px; background: #000; color: #fff; padding: 16px; border: none; border-radius: 12px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 99; }
</style>