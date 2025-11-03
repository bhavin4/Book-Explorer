import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchBookById, Volume } from "../utils/api";
import { useAppDispatch, useAppSelector } from "../hooks/typedHooks";
import { addFavorite, removeFavorite } from "../features/favorites/favoritesSlice";
import { ArrowLeft, Launch } from "@mui/icons-material";
import FavoriteButton from "../components/ui/FavoriteButton";

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<Volume | null>(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((s) => s.favorites.items);

  useEffect(() => {
    const loadBook = async () => {
      if (!id) return;
      const data = await fetchBookById(id);
      setBook(data);
      setLoading(false);
    };
    loadBook();
  }, [id]);

  if (loading)
    return <div className="text-center mt-20 text-gray-500">Loading book details...</div>;
  if (!book) return <div className="text-center mt-20 text-gray-500">Book not found.</div>;

  const info = book.volumeInfo;
  const isFav = favorites.some((f) => f.id === book.id);

  const handleFavorite = () => {
    if (isFav) dispatch(removeFavorite(book.id));
    else
      dispatch(
        addFavorite({
          id: book.id,
          title: info.title,
          authors: info.authors,
          description: info.description,
          thumbnail: info.imageLinks?.thumbnail,
        })
      );
  };

  const thumbnail = info.imageLinks?.thumbnail?.replace("http://", "https://");

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          to="/"
          className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium mb-10"
        >
          <ArrowLeft fontSize="small" className="mr-1" /> Back to Search
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[340px,1fr] gap-14 items-start">
          <div className=" top-28 self-start">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white">
              {thumbnail ? (
                <img
                  src={thumbnail}
                  alt={info.title}
                  className="w-full object-cover aspect-[2/3]"
                />
              ) : (
                <div className="flex items-center justify-center aspect-[2/3] bg-gray-100 text-6xl">
                  📚
                </div>
              )}
              <div className="p-4 border-t bg-gray-50">
                <FavoriteButton isFav={isFav} onClick={handleFavorite} />
              </div>
            </div>
          </div>

          <div className="space-y-5 pr-4">
            <div className="space-y-1">
              <h1 className="text-4xl font-bold text-gray-900">{info.title}</h1>
              <p className="text-gray-700 text-lg">
                {info.authors?.join(", ") || "Unknown Author"}{" "}
                {info.publisher && <>• {info.publisher}</>}{" "}
                {info.publishedDate && <>({info.publishedDate})</>}
              </p>
            </div>

            {info.categories && (
              <div className="flex flex-wrap gap-2">
                {info.categories.map((cat) => (
                  <span
                    key={cat}
                    className="bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            )}

            <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Book Information</h2>
              <div className="grid sm:grid-cols-2 gap-y-3 text-sm text-gray-700">
                {info.publisher && (
                  <p>
                    <span className="font-medium text-gray-500">Publisher:</span> {info.publisher}
                  </p>
                )}
                {info.publishedDate && (
                  <p>
                    <span className="font-medium text-gray-500">Published:</span>{" "}
                    {info.publishedDate}
                  </p>
                )}
                {info.pageCount && (
                  <p>
                    <span className="font-medium text-gray-500">Pages:</span> {info.pageCount}
                  </p>
                )}
                {info.language && (
                  <p>
                    <span className="font-medium text-gray-500">Language:</span>{" "}
                    {info.language.toUpperCase()}
                  </p>
                )}
              </div>
            </div>

            {info.description && (
              <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Description</h2>
                <div
                  className="text-gray-700 leading-relaxed prose max-w-none overflow-visible"
                  dangerouslySetInnerHTML={{ __html: info.description }}
                />
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-2">
              {info.previewLink && (
                <a
                  href={info.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-6 py-2.5 rounded-md flex items-center shadow-sm transition-all"
                >
                  Preview Book <Launch fontSize="small" className="ml-2" />
                </a>
              )}
              {info.infoLink && (
                <a
                  href={info.infoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-orange-500 text-orange-600 hover:bg-orange-50 text-sm px-6 py-2.5 rounded-md flex items-center shadow-sm transition-all"
                >
                  More Info <Launch fontSize="small" className="ml-2" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
