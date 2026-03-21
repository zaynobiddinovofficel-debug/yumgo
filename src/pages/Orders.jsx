import TopHeader from '../components/layout/TopHeader.jsx'
import OrderCard from '../components/orders/OrderCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { useOrderStore } from '../store/useOrderStore.js'
import { useCartStore } from '../store/useCartStore.js'
import { products } from '../data/products.js'

export default function Orders() {
  const { history } = useOrderStore()
  const { add } = useCartStore()

  const handleReorder = (order) => {
    order.items.forEach((name) => {
      const product = products.find((p) => p.name === name)
      if (product) add(product.id, 1)
    })
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Buyurtmalar" subtitle="Tarix" showLocation={false} />
      <div className="px-5 space-y-3">
        {history.length === 0 ? (
          <EmptyState title="Hali buyurtma yo‘q" subtitle="Biror taom tanlab ko‘ring" icon="🗒️" />
        ) : (
          history.map((order) => <OrderCard key={order.id} order={order} onReorder={() => handleReorder(order)} />)
        )}
      </div>
    </div>
  )
}
