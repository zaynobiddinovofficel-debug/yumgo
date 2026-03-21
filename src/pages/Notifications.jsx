import TopHeader from '../components/layout/TopHeader.jsx'
import NotificationCard from '../components/notifications/NotificationCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { notifications } from '../data/notifications.js'

export default function Notifications() {
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Bildirishnomalar" subtitle="Yangiliklar" showBack showLocation={false} />
      <div className="px-5 space-y-3">
        {notifications.length === 0 ? (
          <EmptyState title="Hozircha xabar yo‘q" subtitle="Yangiliklarni shu yerdan olasiz" icon="🔔" />
        ) : (
          notifications.map((item) => <NotificationCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  )
}
