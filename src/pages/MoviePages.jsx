import { useSearchParams } from "react-router"
import { MovieList } from "../components/MovieList/MovieList"
import { SearchBar } from "../components/SearchBar/SearchBar"
import { useEffect, useState } from "react"
import { fetchMovies } from "../services/moviesApi"

const MoviePages = () => {
    const [movies, setMovies] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();
        const query = searchParams.get("query") || "";
        const handleSearch = (value) => {
          setSearchParams({ query: value });
        };
    useEffect(() => {
        if (!query) return;
        const getMovies = async () => {
            const data = await fetchMovies(query);
            setMovies(data);
        };
        getMovies();
    },[query])

    return (
        <>
            <SearchBar onSearch={handleSearch} />
            {movies && <MovieList movies={movies}/>}
        </>
    )
}
export default MoviePages