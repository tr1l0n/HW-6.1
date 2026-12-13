import { NavLink } from "react-router";
import s from './AppBar.module.css';
export const AppBar = () => {
    return (
      <section className={s.sect}>
        <NavLink
          className={({ isActive }) => (isActive ? `${s.isActive}` : `${s.notActive}`)}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? `${s.isActive}` : `${s.notActive}`)}
          to="/movies"
        >
          Movies
        </NavLink>
      </section>
    );
}
