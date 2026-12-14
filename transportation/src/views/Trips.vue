<script setup>
import { Search, ChevronRight, Plus } from 'lucide-vue-next'

const trips = [
  { id: '0820', time: '08:30 → 09:15', route: 'БЦ «Горизонт» — ЖК «Северный»', driver: 'Александр Смирнов', car: 'Kia Rio • A123BC', status: 'На маршруте' },
  { id: '0825', time: '08:45 → 09:30', route: 'Завод «Восток» — БЦ «Горизонт»', driver: 'Дмитрий Волков', car: 'Skoda Octavia • B456CD', status: 'Завершен' }
]
</script>

<template>
  <div class="page">
    <header class="page-header">
      <h1>Рейсы</h1>
      <span class="count">24 рейса</span>
    </header>

    <div class="search-bar">
      <Search size="20" color="#999" />
      <input type="text" placeholder="Поиск по адресу..." />
    </div>

    <div class="filters">
      <button class="filter-btn active">Сегодня</button>
      <button class="filter-btn">В работе</button>
      <button class="filter-btn">Завершен</button>
    </div>

    <div class="list">
      <div v-for="trip in trips" :key="trip.id" class="card">
        <div class="card-header">
          <span class="card-id">№ {{ trip.id }}</span>
          <span class="badge-black">{{ trip.status }}</span>
        </div>
        <h2 class="trip-time">{{ trip.time }}</h2>
        <p class="card-text">{{ trip.route }}</p>
        <div class="card-footer">
          <div class="driver-info">
            <span class="driver-name">{{ trip.driver }}</span>
            <span class="car-info">{{ trip.car }}</span>
          </div>
          <ChevronRight size="20" color="#999" />
        </div>
      </div>
    </div>

    <button class="btn-fixed">
      <Plus size="20" /> Создать рейс
    </button>
  </div>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
h1 { font-size: 24px; font-weight: 600; }
.count { color: var(--text-muted); font-size: 14px; }
.search-bar { display: flex; align-items: center; background: var(--bg-card); padding: 12px 16px; border-radius: 12px; gap: 12px; margin-bottom: 16px; border: 1px solid var(--border-color); }
.search-bar input { border: none; outline: none; flex: 1; font-size: 16px; background: transparent; color: var(--text-main); }
.filters { display: flex; gap: 8px; margin-bottom: 24px; overflow-x: auto; }
.filter-btn { padding: 8px 16px; border-radius: 20px; border: 1px solid var(--border-color); background: transparent; white-space: nowrap; cursor: pointer; color: var(--text-muted); }
.filter-btn.active { background: #000; color: #fff; border-color: #000; }
.list { display: flex; flex-direction: column; gap: 12px; }
.card { background: var(--bg-card); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color); }
.card-header { display: flex; justify-content: space-between; margin-bottom: 12px; align-items: center; }
.card-id { font-weight: 600; font-size: 14px; }
.trip-time { font-size: 20px; font-weight: 600; margin-bottom: 4px; }
.card-text { color: var(--text-muted); font-size: 14px; margin-bottom: 16px; }
.card-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 12px; }
.driver-info { display: flex; flex-direction: column; }
.driver-name { font-size: 14px; font-weight: 500; }
.car-info { font-size: 12px; color: var(--text-muted); }
.btn-fixed { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); width: calc(100% - 32px); max-width: 400px; background: #000; color: #fff; padding: 16px; border: none; border-radius: 12px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 99; }
</style>