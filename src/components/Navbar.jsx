import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Car, Smartphone, Monitor as ComputerIcon, Bike, Zap } from 'lucide-react'
import catalogData from '../data/catalog.json'

const CATEGORY_ICONS = {
  Cars: <Car size={16} />,
  Phones: <Smartphone size={16} />,
  Computers: <ComputerIcon size={16} />,
  Bikes: <Bike size={16} />,
}

export default function Navbar() {
  const categories = [...new Set(catalogData.map((item) => item.category))]
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false) // scrolling down
      } else {
        setIsVisible(true) // scrolling up
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <nav className={`navbar ${!isVisible ? 'navbar--hidden' : ''}`} id="main-navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" id="navbar-brand-link">
          <span className="navbar__brand-icon">
            <Zap size={20} />
          </span>
          CatalogX
        </Link>
        <div className="navbar__stats">
          {categories.map((cat) => (
            <div className="navbar__stat" key={cat}>
              <span className='' style={{ marginTop: '4px' }}>{CATEGORY_ICONS[cat]}</span>
              <span className="navbar__stat-count">
                {catalogData.filter((i) => i.category === cat).length}
              </span>
              <span>{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
