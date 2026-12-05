import { useState } from "react"

export const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("");
    const handleSubmit = e => {
        e.preventDefault();
        onSearch(query);
        e.currentTarget.reset()
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={query} onChange={(e)=> setQuery(e.target.value)}/>
            <button type="submit">Search</button>
        </form>
    )
}
