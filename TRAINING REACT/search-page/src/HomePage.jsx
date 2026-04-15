import { useState } from 'react'
import Search from './components/Search'
import Table from './components/Table'
import './homepage.css'

function HomePage() {
    const [count, setCount] = useState(0)

    return (
        <div className="body">
          <Search />
          <Table />
        </div>
    )
}

export default HomePage