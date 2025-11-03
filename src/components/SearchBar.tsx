import React, { useState } from "react";
import { Search } from "@mui/icons-material";
import Input from "./ui/Input";
import Button from "./ui/Button";

interface SearchBarProps {
  onSearch: (query: { title?: string; author?: string; publisher?: string; isbn?: string }) => void;
  loading?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publisher, setPublisher] = useState("");
  const [isbn, setIsbn] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title && !author && !publisher && !isbn) {
      alert("Please fill at least one search field.");
      return;
    }

    onSearch({ title, author, publisher, isbn });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-3xl mx-auto text-left mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input label="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <Input label="Publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} />
        <Input label="ISBN" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-12 shadow-soft hover:shadow-hover transition-all bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg"
      >
        {loading ? (
          "Searching..."
        ) : (
          <>
            <Search className="mr-2 h-5 w-5" />
            Search Books
          </>
        )}
      </Button>
    </form>
  );
};

export default SearchBar;
