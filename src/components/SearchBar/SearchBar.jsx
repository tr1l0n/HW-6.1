import { useState } from "react"

export const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");
    const handleSubmit = e => {
        e.preventDefault();
        onSearch(query);
        setQuery("");
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={query} onChange={(e)=> setQuery(e.target.value)} required/>
            <button type="submit">Search</button>
        </form>
    )
}
