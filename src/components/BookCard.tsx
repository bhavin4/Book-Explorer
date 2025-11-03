import { Link } from "react-router-dom";
import { Volume } from "../utils/api";
import FavoriteButton from "./ui/FavoriteButton";
import { useAppSelector } from "../hooks/typedHooks";

type Props = {
  item: Volume;
  onToggleFav?: (id: string) => void;
};

export default function BookCard({ item, onToggleFav }: Props) {
  const info = item.volumeInfo;
  const thumb = info.imageLinks?.thumbnail;

  // ✅ get favorites from Redux
  const favorites = useAppSelector((s) => s.favorites.items);
  const isFav = favorites.some((fav) => fav.id === item.id);

  return (
    <div className="bg-white rounded-lg overflow-hidden animate-fade-in border border-gray-100">
      <Link to={`/book/${item.id}`} className="block group overflow-hidden">
        <div className="overflow-hidden rounded-t-lg">
          <img
            src={thumb}
            alt={info.title}
            className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="p-3 flex justify-between">
        <div>
          <h3 className="font-semibold text-base line-clamp-2 group-hover:text-orange-600 transition-colors">
            {info.title}
          </h3>
          <p className="text-xs text-gray-500">{info.authors?.join(", ")}</p>
          {info.publishedDate && (
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(info.publishedDate).getFullYear()}
            </p>
          )}
        </div>

        <div className="mt-2">
          <FavoriteButton isFav={isFav} onClick={() => onToggleFav?.(item.id)} />
        </div>
      </div>
    </div>
  );
}
