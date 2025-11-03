import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/typedHooks";
import { removeFavorite } from "../features/favorites/favoritesSlice";
import BookCard from "../components/BookCard";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

const Favorites: React.FC = () => {
  const { items } = useAppSelector((s) => s.favorites);
  const dispatch = useAppDispatch();
  const handleRemove = (id: string) => {
    dispatch(removeFavorite(id));
  };
  return (
    <div className="p-4">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">My Favorites</h1>
        <p className="text-muted-foreground text-lg">
          {items.length} {items.length === 1 ? "book" : "books"} saved
        </p>
      </div>
      {items.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="text-8xl mb-6 animate-float">💙</div>
          <h2 className="text-2xl font-semibold mb-2">No favorites yet</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Start adding books you love to build your personal collection
          </p>
          <Button>
            <Link to="/">Explore Books</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((book) => (
            <BookCard
              key={book.id}
              item={{
                id: book.id,
                volumeInfo: {
                  title: book.title,
                  authors: book.authors,
                  description: book.description,
                  imageLinks: { thumbnail: book.thumbnail },
                },
              }}
              onToggleFav={() => handleRemove(book.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
