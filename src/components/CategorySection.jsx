import { Car, Smartphone, Monitor as ComputerIcon, Bike, Package } from 'lucide-react'
import ItemCard from './ItemCard'

const CATEGORY_ICONS = {
  Cars: <Car size={24} />,
  Phones: <Smartphone size={24} />,
  Computers: <ComputerIcon size={24} />,
  Bikes: <Bike size={24} />,
}

export default function CategorySection({ category, items, index }) {
  return (
    <section
      className="category-section"
      id={`category-${category.toLowerCase()}`}
      style={{ animationDelay: `${0.1 * index}s` }}
    >
      <div className="category-header">
        <div className={`category-icon category-icon--${category}`}>
          {CATEGORY_ICONS[category] || <Package size={24} />}
        </div>
        <h2 className="category-title">{category}</h2>
        <span className="category-count">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      <div className="category-grid">
        {items.map((item) => {
          const itemId = item.id || item.itemname.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          return <ItemCard key={itemId} item={item} />
        })}
      </div>
    </section>
  )
}
