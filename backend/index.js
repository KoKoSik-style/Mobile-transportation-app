const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Моковые данные
const dashboardData = {
  stats: { totalTrips: 24, activeOrders: 186, drivers: 12, freeCars: 8 },
  activeTrip: { id: 'ТП 284', time: '08:30 → 09:15', route: 'БЦ «Горизонт» — ЖК «Северный»', status: 'На маршруте' },
  currentRoute: [
    { id: 1, time: '08:30', address: 'ул. Ленина, 42', status: 'Завершен' },
    { id: 2, time: '08:45', address: 'пр-т Мира, 15', status: 'В пути' }
  ]
};

const orders = [
  { id: '284', client: 'БЦ «Горизонт»', from: 'ул. Ленина, 42', to: 'ЖК «Северный»', time: '08:30', status: 'Новый', date: '14 окт' },
  { id: '283', client: 'Завод «Восток»', from: 'Пролетарский пр., 7', to: 'ул. Строителей, 15', time: '09:15', status: 'В работе', date: '14 окт' }
];

app.get('/api/dashboard', (req, res) => res.json(dashboardData));
app.get('/api/orders', (req, res) => res.json(orders));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));