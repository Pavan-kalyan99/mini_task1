import { useState, useMemo } from 'react'
import Navbar from '../components/Navbar'
import CategorySection from '../components/CategorySection'
import catalogData from '../data/catalog.json'

const CATEGORY_ORDER = ['Cars', 'Bikes', 'Phones', 'Computers']

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = useMemo(() => {
    const cats = [...new Set(catalogData.map((item) => item.category))]
    return cats.sort((a, b) => {
      const aIdx = CATEGORY_ORDER.indexOf(a)
      const bIdx = CATEGORY_ORDER.indexOf(b)
      return (aIdx === -1 ? 999 : aIdx) - (bIdx === -1 ? 999 : bIdx)
    })
  }, [])

  const groupedItems = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? catalogData
        : catalogData.filter((item) => item.category === activeFilter)

    const groups = {}
    filtered.forEach((item) => {
      if (!groups[item.category]) groups[item.category] = []
      groups[item.category].push(item)
    })
    return groups
  }, [activeFilter])

  const displayCategories =
    activeFilter === 'All'
      ? categories.filter((cat) => groupedItems[cat])
      : [activeFilter]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <header className="hero" id="hero-section">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Curated Collection
        </div>
        <h1 className="hero__title">
          Explore Our{' '}
          <span className="hero__title-gradient">Premium Catalog</span>
        </h1>
        <p className="hero__subtitle">
          Discover a curated selection of the finest products across categories.
          From high-performance vehicles to cutting-edge technology.
        </p>
      </header>

      {/* Category Filter Bar */}
      <div className="filter-bar" id="filter-bar">
        <button
          className={`filter-btn ${activeFilter === 'All' ? 'filter-btn--active' : ''}`}
          onClick={() => setActiveFilter('All')}
          id="filter-all"
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeFilter === cat ? 'filter-btn--active' : ''}`}
            onClick={() => setActiveFilter(cat)}
            id={`filter-${cat.toLowerCase()}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Category Sections */}
      <main className="catalog-container" id="catalog-main">
        {displayCategories.map((cat, idx) => (
          <CategorySection
            key={cat}
            category={cat}
            items={groupedItems[cat]}
            index={idx}
          />
        ))}
      </main>
    </>
  )
}
