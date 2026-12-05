import { Link, useLocation} from "react-router";
const Home = ({ movies }) => {
    const location = useLocation()
    return (
        <ul>
            Trending today
        {movies.map((movie) => (
            <li key={movie.id}>
                <Link to={`/movies/${movie.id}`} state={{from: location}}>{movie.original_title}</Link>
            </li>
        ))}
      </ul>
    );
   
}
export default Home