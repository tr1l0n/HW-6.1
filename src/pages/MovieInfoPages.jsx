import { Outlet,Link, useLocation } from "react-router"
import { Movie } from "../components/Movie"
import s from './movieinfopages.module.css'
const MovieInfoPages = () => {
  const location = useLocation();
     return (
       <>
         <Movie />
         <div className={s.line}>
           <p>Additional Information</p>
           <div
             className={s.list}
           >
             {" "}
             <Link to={`cast`} state={{from:location}}>Cast</Link>
             <Link to={`reviews`} state={{from:location}}>Reviews</Link>
           </div>
         </div>
         <Outlet />
       </>
     );
}
export default MovieInfoPages