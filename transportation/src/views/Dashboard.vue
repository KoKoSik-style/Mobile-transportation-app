<script setup>
import { ref } from 'vue'
import { ChevronRight, MapPin } from 'lucide-vue-next'

const data = ref({
  stats: { totalTrips: '24', activeOrders: '186', drivers: '12', freeCars: '08' },
  activeTrip: { id: 'ТП 284', time: '08:30 → 09:15', route: 'БЦ «Горизонт» — ЖК «Северный»' },
})
</script>

<template>
  <div class="dashboard">
    <header class="page-header">
      <div>
        <h1>Дашборд</h1>
        <p class="date">Понедельник, 14 октября</p>
      </div>
      <button class="btn-outline">Сводка</button>
    </header>

    <div class="stats-grid">
      <div class="stat-card"><span>{{ data.stats.totalTrips }}</span><p>Поездки</p></div>
      <div class="stat-card"><span>{{ data.stats.activeOrders }}</span><p>Заявки</p></div>
      <div class="stat-card"><span>{{ data.stats.drivers }}</span><p>Водители</p></div>
      <div class="stat-card"><span>{{ data.stats.freeCars }}</span><p>Свободные авто</p></div>
    </div>

    <div class="active-trip-card">
      <div class="trip-header">
        <span class="badge-white">Активный рейс</span>
        <span class="trip-id">{{ data.activeTrip.id }}</span>
      </div>
      <h2 class="trip-time">{{ data.activeTrip.time }}</h2>
      <p class="trip-route">{{ data.activeTrip.route }}</p>
      <div class="trip-footer">
        <span>Водитель: Александр</span>
        <span>2 ч 15 мин</span>
      </div>
    </div>

    <div class="section-title">
      <h3>Текущий маршрут</h3>
      <a href="#">Весь маршрут</a>
    </div>

    <div class="route-list">
      <div class="route-item">
        <div class="route-icon"><MapPin size="16" /></div>
        <div class="route-info">
          <span class="address">ул. Ленина, 42</span>
          <span class="status">Завершен</span>
        </div>
        <ChevronRight size="16" class="chevron" />
      </div>
      <div class="route-item">
        <div class="route-icon active"><MapPin size="16" /></div>
        <div class="route-info">
          <span class="address">пр-т Мира, 15</span>
          <span class="status">В пути</span>
        </div>
        <ChevronRight size="16" class="chevron" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
h1 { font-size: 24px; font-weight: 600; }
.date { color: var(--text-muted); font-size: 14px; margin-top: 4px; }
.btn-outline { background: transparent; border: 1px solid var(--border-color); padding: 8px 16px; border-radius: 20px; font-size: 14px; cursor: pointer; color: var(--text-main); }

.stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
.stat-card { background: var(--bg-card); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color); }
.stat-card span { font-size: 28px; font-weight: 600; display: block; margin-bottom: 4px; }
.stat-card p { color: var(--text-muted); font-size: 14px; }

.active-trip-card { background: #000; color: #fff; padding: 20px; border-radius: 16px; margin-bottom: 24px; }
.trip-header { display: flex; justify-content: space-between; margin-bottom: 16px; font-size: 12px; color: #aaa; align-items: center; }
.badge-white { background: #fff; color: #000; padding: 4px 8px; border-radius: 4px; font-weight: 600; font-size: 10px; text-transform: uppercase; }
.trip-time { font-size: 24px; font-weight: 600; margin-bottom: 8px; }
.trip-route { color: #ccc; font-size: 14px; margin-bottom: 20px; }
.trip-footer { display: flex; justify-content: space-between; font-size: 12px; color: #aaa; border-top: 1px solid #333; padding-top: 16px; }

.section-title { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.section-title h3 { font-size: 18px; font-weight: 600; }
.section-title a { color: var(--text-muted); text-decoration: none; font-size: 14px; }

.route-list { background: var(--bg-card); border-radius: 12px; border: 1px solid var(--border-color); overflow: hidden; }
.route-item { display: flex; align-items: center; padding: 16px; border-bottom: 1px solid var(--border-color); }
.route-item:last-child { border-bottom: none; }
.route-icon { width: 32px; height: 32px; background: var(--bg-main); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 16px; color: var(--text-muted); }
.route-icon.active { background: #000; color: #fff; }
.route-info { flex: 1; display: flex; flex-direction: column; }
.address { font-weight: 500; font-size: 14px; }
.status { font-size: 12px; color: var(--text-muted); }
.chevron { color: var(--text-muted); }
</style>