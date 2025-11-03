# 📚 Book Explorer

A modern and responsive web app for searching and discovering books using the Google Books API.  
Built with **React**, **TypeScript**, and **Tailwind CSS**.

---

## 🚀 Features

- 🔍 **Search Books** — Find books by title, author, or keyword  
- 📖 **Book Details** — View detailed info for each book  
- ❤️ **Favorites** — Add or remove books from your favorites list  
- 💾 **Persistent Storage** — Favorites are saved in local storage  
- 📱 **Responsive Design** — Works beautifully on mobile, tablet, and desktop  
- ⚡ **Fast Performance** — Lazy loading and optimized rendering

---

## 🛠️ Tech Stack

- **React 18 + TypeScript**
- **React Router v6**
- **Context API** for state management
- **Tailwind CSS** for styling
- **Vite** as the build tool
- **Google Books API** for fetching book data

---

src/
├── components/          # Reusable UI components
│   ├── BookCard.tsx    # Individual book display card
│   ├── Header.tsx      # Navigation header
│   ├── SearchBar.tsx   # Multi-field search form
│   └── ui/             # shadcn-ui components
├── hooks/              # Custom React hooks
│   ├── typeHooks.ts     # Google Books API integration
├── pages/              # Route pages
│   ├── Home.tsx        # Main search page
│   ├── BookDetails.tsx # Book details page (lazy loaded)
│   ├── Favorites.tsx   # Favorites collection page
│   └── NotFound.tsx    # 404 error page
├── utils/              # TypeScript type definitions
│   └── app.ts         # types and fetch and post api
└── App.tsx             # Main application component
```


```

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bhavin4/Book-Explorer.git
   cd Book-Explorer

```

