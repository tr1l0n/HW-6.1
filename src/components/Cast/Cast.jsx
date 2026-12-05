import { useEffect, useState } from "react";
import { useParams } from "react-router"
import { fetchMovieCast } from "../../services/moviesApi";

export const Cast = () => {
    const [cast, setCast] = useState([]);
    const {movieId} = useParams();
    useEffect(() => {
        const getCast = async () => {
            const data =await fetchMovieCast(movieId);
            setCast(data);
        }
        getCast()
    },[movieId])
    console.log(cast);
    
    return (
        <>
            <ul style={{display:"flex",flexDirection:"column",gap:"20px",padding:"32px"}}>
                {cast.map(({id, character, original_name, profile_path }) => (
                    <li key={id}>
                        <img src={`https://image.tmdb.org/t/p/w92${profile_path}`} alt="picture" />
                        <p>{original_name}</p>
                        <p>Character:{character}</p>
                    </li>
                ))}
            </ul>
        </>
    )
}
