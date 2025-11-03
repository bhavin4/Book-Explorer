import React, { useState } from "react";
import BookCard from "../components/BookCard";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert, { AlertColor } from "@mui/material/Alert";
import { useAppDispatch, useAppSelector } from "../hooks/typedHooks";
import { addFavorite, removeFavorite } from "../features/favorites/favoritesSlice";
import { fetchBooks, Volume } from "../utils/api";
import SearchBar from "../components/SearchBar";

const Home: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Volume[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>("warning");

  const dispatch = useAppDispatch();
  const favorites = useAppSelector((s) => s.favorites.items);

  const handleSnackbar = (message: string, severity: AlertColor = "warning") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => setSnackbarOpen(false);

  const handleSearch = async (query: {
    title?: string;
    author?: string;
    publisher?: string;
    isbn?: string;
  }) => {
    setLoading(true);
    const queryParts: string[] = [];
    if (query.title) queryParts.push(`intitle:${query.title}`);
    if (query.author) queryParts.push(`inauthor:${query.author}`);
    if (query.publisher) queryParts.push(`inpublisher:${query.publisher}`);
    if (query.isbn) queryParts.push(`isbn:${query.isbn}`);
    const q = queryParts.join("+");

    const res = await fetchBooks(q, 20);
    setResults(res.items || []);
    setTotal(res.totalItems || 0);
    setLoading(false);
  };

  const toggleFavorite = (book: Volume) => {
    const exists = favorites.find((f) => f.id === book.id);
    if (exists) {
      dispatch(removeFavorite(book.id));
      handleSnackbar("Removed from favorites.", "info");
    } else {
      dispatch(
        addFavorite({
          id: book.id,
          title: book.volumeInfo.title,
          authors: book.volumeInfo.authors,
          description: book.volumeInfo.description,
          thumbnail: book.volumeInfo.imageLinks?.thumbnail,
        })
      );
      handleSnackbar("Added to favorites!", "success");
    }
  };

  return (
    <div className="p-4">
      <div
        className="rounded-2xl p-6 text-white text-center mb-8 py-20 px-4 relative"
        style={{
          background:
            "linear-gradient(135deg, hsl(30 95% 55%) 0%, hsl(25 90% 50%) 50%, hsl(230 60% 55%) 100%)",
        }}
      >
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-bold mb-4">Discover Your Next Great Read</h1>
          <p>
            Search millions of books, explore new worlds, and build your personal reading collection
          </p>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
        <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">📖</div>
        <div
          className="absolute bottom-10 right-10 text-6xl opacity-10 animate-float"
          style={{ animationDelay: "1s" }}
        >
          📚
        </div>
      </div>

      <div className="px-28">
        {" "}
        {!loading && total > 0 && (
          <div className=" text-gray-700 dark:text-gray-300 mb-4">
            <h2 className="text-2xl font-bold">Found {total.toLocaleString()} books</h2>
            <p className="text-muted-foreground">Showing {results.length} results</p>
          </div>
        )}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((book) => (
            <BookCard key={book.id} item={book} onToggleFav={() => toggleFavorite(book)} />
          ))}
        </div>
        {!loading && results.length === 0 && (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-8xl mb-6 animate-float">📚</div>
            <h3 className="text-2xl font-semibold mb-2">Start exploring</h3>
            <p className="text-muted-foreground text-lg">
              Search for books by title, author, publisher, or ISBN
            </p>
          </div>
        )}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <MuiAlert
            onClose={handleCloseSnackbar}
            severity={snackbarSeverity}
            elevation={6}
            variant="filled"
          >
            {snackbarMessage}
          </MuiAlert>
        </Snackbar>
      </div>
    </div>
  );
};

export default Home;
