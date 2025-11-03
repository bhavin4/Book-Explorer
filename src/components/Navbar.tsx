import { NavLink } from "react-router-dom";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useAppSelector } from "../hooks/typedHooks";

export default function Navbar(): JSX.Element {
  const favoritesCount = useAppSelector((s) => s.favorites.items.length);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/70 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <NavLink to="/" className="flex items-center gap-2 group">
          <MenuBookIcon className="h-6 w-6 text-orange-500 transition-transform group-hover:scale-110" />
          <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Book Explorer
          </span>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-1.5 text-sm rounded-md font-medium transition-all duration-200 flex items-center gap-1
              ${
                isActive
                  ? "bg-orange-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              }`
            }
          >
            Explore
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `relative px-3 py-1.5 text-sm rounded-md font-medium transition-all duration-200 flex items-center gap-1
              ${
                isActive
                  ? "bg-orange-500 text-white shadow-md"
                  : "text-gray-700 hover:bg-orange-50 hover:text-orange-600"
              }`
            }
          >
            <FavoriteIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Favorites</span>

            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-semibold rounded-full px-2 py-[2px] leading-none shadow-md">
                {favoritesCount}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
