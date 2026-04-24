import { Link } from 'react-router-dom'

export default function ItemCard({ item }) {
  const itemId = item.id || item.itemname.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <Link
      to={`/item/${itemId}`}
      className="item-card"
      id={`item-card-${itemId}`}
    >
      <div className="item-card__image">
        <img src={item.image} alt={item.itemname} loading="lazy" />
        <div className="item-card__image-gradient" />
        <div className="item-card__overlay">
          <span className="item-card__overlay-text">View Details →</span>
        </div>
      </div>
      <div className="item-card__body">
        <span className={`item-card__category item-card__category--${item.category}`}>
          {item.category}
        </span>
        <h3 className="item-card__name">{item.itemname}</h3>
        <div className="item-card__props">
          {item.itemprops.slice(0, 3).map((prop, idx) => (
            <span className="item-card__prop" key={idx}>
              <span className="item-card__prop-label">{prop.label}:</span>
              <span className="item-card__prop-value">{prop.value}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
