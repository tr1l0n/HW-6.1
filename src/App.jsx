import { lazy } from "react";
import { useEffect, useState } from "react"
import { Routes,Route } from "react-router"
import { fetchTrending } from "./services/moviesApi"
import { SharedLayout } from "./components/SharedLayout/SharedLayout";

const Home = lazy(() => import("./pages/HomePage"));
const MoviePages = lazy(() => import("./pages/MoviePages"));
const MovieInfoPages = lazy(() => import("./pages/MovieInfoPages"));
const MovieCastPages = lazy(() => import("./pages/MovieCastPages"));
const MovieReviewsPage = lazy(() => import("./pages/MovieReviewsPage"));

function App() {
  const [trendMovies, setTrendMovies] = useState([]);
  useEffect(() => {
    const getTrending = async() => {
      const data = await fetchTrending();
      setTrendMovies(data);
    }
    getTrending()
  }, [])
  return (
    <Routes>
      <Route path="/" element={<SharedLayout/>}>
        <Route index element={<Home movies={trendMovies} />} />
        <Route path="movies" element={<MoviePages/>} />
        <Route path="movies/:movieId" element={<MovieInfoPages/>}>
          <Route path="cast" element={<MovieCastPages/>} />
          <Route path="reviews" element={<MovieReviewsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
  
  
 
export default App