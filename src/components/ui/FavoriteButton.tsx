import React from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";

type FavoriteButtonProps = {
  isFav?: boolean;
  onClick?: () => void;
};

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ isFav = false, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isFav ? "Remove from favorites" : "Add to favorites"} // ✅ Fix: accessibility label
      className={`p-2 rounded-full transition-all duration-300 focus:outline-none ${
        isFav
          ? "bg-orange-500 text-white hover:bg-orange-600"
          : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-orange-500"
      }`}
    >
      <FavoriteIcon className="h-5 w-5" />
    </button>
  );
};

export default FavoriteButton;
