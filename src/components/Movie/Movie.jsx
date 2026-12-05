import { useEffect, useState } from "react";
import { Link, useLocation,  useParams } from "react-router"
import { fetchMovieById } from "../../services/moviesApi";

export const Movie = () => {
    const location = useLocation();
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
        <Link to={location?.state?.from}>Go back</Link>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
            borderBottom: "1px solid black",
            paddingBottom: "30px",
          }}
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
