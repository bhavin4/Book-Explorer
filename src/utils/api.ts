import axios from "axios";

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export type Volume = {
  id: string;
  volumeInfo: {
    title?: string;
    authors?: string[];
    description?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
    language?: string;
    categories?: string[];
    previewLink?: string;
    infoLink?: string;
  };
};

export const fetchBooks = async (
  query: string,
  maxResults = 20
): Promise<{ items: Volume[]; totalItems: number }> => {
  const q = encodeURIComponent(query);
  const res = await axios.get(`${BASE_URL}?q=${q}&maxResults=${maxResults}`);
  return {
    items: res.data.items as Volume[],
    totalItems: res.data.totalItems || 0,
  };
};

export const fetchBookById = async (id: string): Promise<Volume> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data as Volume;
};
