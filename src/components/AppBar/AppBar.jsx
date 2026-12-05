import { NavLink } from "react-router";
import s from './AppBar.module.css';
export const AppBar = () => {
    return (
      <section className={s.sect}>
        <NavLink
          className={({ isActive }) => (isActive ? "link active" : "link")}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "link active" : "link")}
          to="/movies"
        >
          Movies
        </NavLink>
      </section>
    );
}
