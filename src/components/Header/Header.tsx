import { ReactElement } from "react";
import { NavLink } from "react-router-dom";
import { useAppSelector } from "../../app/hooksStore";

const Header = (): ReactElement => {
  const countFav = useAppSelector((s) => s.favorites.items.length);

  return (
    <header className="flex items-center justify-between mb-10">
      <NavLink className="text-4xl font-bold" to="/">
        Rick&Morty
      </NavLink>
      <div className="flex items-center justify-center">
        <NavLink className="text-lg" to="/favorites">
          ⭐ Избранное ({countFav})
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
