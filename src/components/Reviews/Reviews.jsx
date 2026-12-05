import { fetchMovieReviews } from "../../services/moviesApi";
import { useState,useEffect } from "react";
import { useParams } from "react-router";
const Reviews = () => {
      const [reviews, setReviews] = useState([]);
      const { movieId } = useParams();
      useEffect(() => {
        const getReviews = async () => {
          const data = await fetchMovieReviews(movieId);
          setReviews(data);
        };
        getReviews();
      }, [movieId]);
    console.log(reviews);
    return (
        <>
            <ul style={{display:"flex",flexDirection:"column",gap:"20px"}}>
                {reviews.map(({ author, id, content }) => (
                    <li key={id}>
                        <h1 style={{fontSize:"20px"}}>{author}:</h1>
                        <p>{content}</p>
                    </li>
                ))}
            </ul>
        </>
    )
}
export default Reviews