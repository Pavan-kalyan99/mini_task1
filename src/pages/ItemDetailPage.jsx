import { useParams, Link, Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import catalogData from '../data/catalog.json'

export default function ItemDetailPage() {
  const { itemId } = useParams()
  const item = catalogData.find((i) => {
    const computedId = i.id || i.itemname.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    return computedId === itemId
  })

  if (!item) {
    return (
      <>
        <Navbar />
        <div className="not-found" id="not-found-section">
          <div className="not-found__code">404</div>
          <p className="not-found__text">
            We couldn't find the item you're looking for.
          </p>
          <Link to="/" className="not-found__btn" id="not-found-home-btn">
            ← Back to Catalog
          </Link>
        </div>
      </>
    )
  }

  return (
    <div className="detail-page" id={`detail-page-${item.id}`}>
      <Navbar />

      {/* Hero Image */}
      <div className="detail-hero">
        <img
          className="detail-hero__img"
          src={item.image}
          alt={item.itemname}
        />
        <div className="detail-hero__overlay" />
        <Link to="/" className="detail-hero__back" id="detail-back-btn">
          ← Back
        </Link>
      </div>

      {/* Content */}
      <div className="detail-content">
        {/* Header Card */}
        <div className="detail-header animate-slide-in" id="detail-header-card">
          <span
            className={`detail-header__category detail-header__category--${item.category}`}
          >
            {item.category}
          </span>
          <h1 className="detail-header__name">{item.itemname}</h1>
        </div>

        {/* Specs Grid */}
        <div className="detail-specs animate-slide-in" style={{ animationDelay: '0.1s' }} id="detail-specs-card">
          <h2 className="detail-specs__title">Specifications</h2>
          <div className="detail-specs__grid">
            {item.itemprops.map((prop, idx) => (
              <div
                className="detail-spec-card"
                key={idx}
                style={{ animationDelay: `${0.15 + idx * 0.05}s` }}
                id={`spec-card-${idx}`}
              >
                <div className="detail-spec-card__label">{prop.label}</div>
                <div className="detail-spec-card__value">{prop.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
