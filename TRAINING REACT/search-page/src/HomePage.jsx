import { useState } from 'react'
import Search from './components/Search'
import './homepage.css'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <div className="body">
      <Search />
    </div>
  )
}

export default HomePage
