export const pastOrders = [
  {
    id: 'YG-4711',
    date: '2026-03-15',
    items: ['Margherita Pizza', 'Berry Smoothie'],
    total: 112000,
    status: 'Yetkazildi',
  },
  {
    id: 'YG-4624',
    date: '2026-03-10',
    items: ['Smoky Double Burger', 'Fresh Orange Juice'],
    total: 91000,
    status: 'Olib ketildi',
  },
  {
    id: 'YG-4520',
    date: '2026-02-28',
    items: ['Qozon Kabob', 'Mango Cheesecake'],
    total: 118000,
    status: 'Stolga',
  },
]

export const activeOrder = {
  id: 'YG-4822',
  eta: '15-18 daqiqa',
  steps: [
    { label: 'Qabul qilindi', done: true },
    { label: 'Tayyorlanmoqda', done: true },
    { label: 'Tayyor', done: false },
    { label: 'Yetkazilmoqda', done: false },
  ],
  items: [
    { name: 'Smoky Double Burger', qty: 1 },
    { name: 'Berry Smoothie', qty: 1 },
  ],
}
