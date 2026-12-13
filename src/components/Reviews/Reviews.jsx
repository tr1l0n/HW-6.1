import { fetchMovieReviews } from "@/services/moviesApi";
import { useState,useEffect } from "react";
import { useParams } from "react-router";
import s from './reviews.module.css'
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
            <ul className={s.list}>
                {reviews.map(({ author, id, content }) => (
                    <li key={id}>
                        <h1 className={ s.text}>{author}:</h1>
                        <p>{content}</p>
                    </li>
                ))}
            </ul>
        </>
    )
}
export default Reviews