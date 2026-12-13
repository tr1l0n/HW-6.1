import { useEffect, useState } from "react";
import { Link, useLocation,  useParams } from "react-router"
import { fetchMovieById } from "@/services/moviesApi";
import s from './movie.module.css'
export const Movie = () => {
  const location = useLocation();
  const [loc, setLoc] = useState(() => location.state.from);
  console.log(loc);
  
    const [movie, setMovie] = useState({});
    const { movieId } = useParams();
    useEffect(() => {
        const getMovie = async () => {
            const data =await fetchMovieById(movieId);
            setMovie(data);
        }
        getMovie();
    }, [movieId]);
    
    return (
      <>
        <Link to={loc}>Go back</Link>
        <div
          className={s.list}
        >
          <img
            src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
            alt="Poster"
          />
          <div>
            <h1>{movie.original_title}</h1>
            <p>User Score: {Math.floor(movie.vote_average * 10)}%</p>
            <h2>Overview</h2>
            <p>{movie.overview}</p>
            <h2>genres:</h2>
            <div>
              {movie.genres?.map((genre) => (
                <li key={genre.id}>{genre.name}</li>
              ))}
            </div>
          </div>
        </div>
        
            
      </>
    );
}
