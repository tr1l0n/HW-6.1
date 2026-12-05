import { Outlet,Link } from "react-router"
import { Movie } from "../components/Movie/Movie"

 const MovieInfoPages = () => {
     return (
       <>
         <Movie />
         <div style={{ border: "1px solid black", height: "100px" }}>
           <p>Additional Information</p>
           <div
             style={{
               display: "flex",
               gap: "10px",
               padding: "10px",
               flexDirection: "Column",
             }}
           >
             {" "}
             <Link to={`cast`}>Cast</Link>
             <Link to={`reviews`}>Reviews</Link>
           </div>
         </div>
         <Outlet />
       </>
     );
}
export default MovieInfoPages