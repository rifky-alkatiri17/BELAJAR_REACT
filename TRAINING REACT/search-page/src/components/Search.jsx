import { useState } from "react";
import './search.css'

export default function Search() {
    const [query, setQuery] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Keyword:", query);
    };

    return (
        <form onSubmit={handleSearch} >
          <input
            type="text"
            placeholder="Cari sesuatu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Cari</button>
        </form>
    );
}