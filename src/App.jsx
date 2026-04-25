import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ItemDetailPage from './pages/ItemDetailPage'

function App() {
  return (
    <div className="app-wrapper">
      {/* Ambient background effects */}
      <div className="bg-grid" />
      <div className="bg-gradient-orb bg-gradient-orb--primary" />
      <div className="bg-gradient-orb bg-gradient-orb--secondary" />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/item/:itemId" element={<ItemDetailPage />} />
      </Routes>
    </div>
  )
}


export default App
