import { Link, useLocation } from "react-router"

export const MovieList = ({ movies }) => {
    const location = useLocation()
    return (
        <ul>
            {movies.map((movie)=>(
                <li key={movie.id}><Link to={`${movie.id}`} state={{from: location}}>{movie.original_title}</Link></li>
            ))}
      </ul>
  )
}
