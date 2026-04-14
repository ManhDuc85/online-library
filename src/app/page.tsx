// src/app/page.tsx
'use client';

import next from 'next';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import api from 'services/api.service';

interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string
}

export default function Home() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalVisible, setTotalVisible] = useState(Number);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
    setPage(1);

    const fetchGlobalBooks = async () => {
      try {
        const response = await api.get('/books/search', {
          params: {q: searchTerm, page: page},
        });
        setTotalVisible(response.data.length);
        setBooks(response.data);
      } catch (err) {
        console.error("Failed to fetch global books", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGlobalBooks();
  }, []);

  const resetSearchBar = async () => {
    const resetPage = 1;
    try {
      const response = await api.get('/books/search', {
        params: {q: '', page: resetPage},
      });
      setTotalVisible(response.data.length);
      setBooks(response.data);
      setPage(resetPage);
      setSearchTerm('');
    } catch (err) {
      console.error("Failed to fetch global books", err);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreBook = async () => {
    const nextPage = page + 1;

    try {
      const response = await api.get('/books/search', {
        params: {q: searchTerm, page: nextPage},
      });
      setBooks(response.data);
      setTotalVisible(response.data.length);
      setPage(nextPage);
    } catch (err) {
      console.error('Failed to load more books', err);
    }
  };

  const loadLessBook = async () => {
    if (page <= 1) return;

    const prevPage = page - 1;

    try {
      const response = await api.get('/books/search', {
        params: {q: searchTerm, page: prevPage},
      });
      setBooks(response.data);
      setTotalVisible(response.data.length);
      setPage(prevPage);
    } catch (err) {
      console.error('Failed to load previous page', err);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><p className="animate-pulse">Loading Global Library...</p></div>;
  }

  const executeSearch = async (e: React.FormEvent) => {
    console.log('here');
    e.preventDefault();
    const resetPage = 1;
    try {
      const response = await api.get('/books/search', {
        params: {q: searchTerm, page: resetPage},
      });
      setTotalVisible(response.data.length);
      setBooks(response.data);
      setPage(resetPage);
    } catch (err) {
      console.error("Search failed", err);
    } finally {
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Dynamic Navbar */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Global Library Hub</h1>

        <div className="flex items-center space-x-6">
          {isLoggedIn ? (
            <>
              <Link
                href="/upload-book"
                className="text-sm font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-md transition-colors"
              >
                + Upload Book
              </Link>
              <Link href="/my-library" className="text-sm font-semibold text-blue-600 hover:text-blue-800">
                My Library
              </Link>
              <button onClick={handleSignOut} className="text-sm font-medium text-gray-500 hover:text-red-500">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/signup" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                Sign Up
              </Link>
              <Link href="/login" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                Sign In
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Global Book Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Explore All Books</h1>
            <p className="mt-3 text-xl text-gray-500 sm:mt-4">Discover stories, knowledge, and adventures.</p>
          </div>

          <form onSubmit={executeSearch} className="w-full sm:max-w-md relative flex">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors shadow-sm text-gray-900"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => resetSearchBar()}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </form>
        </div>

        {books.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 border-dashed">
            {searchTerm ? (
              <p className="text-gray-500 text-lg">Nobody but us chickens here.</p>
            ) : (
              <p className="text-gray-500 text-lg">Nobody but us chickens here.</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-4  gap-6 w-full">
            {
              books.map((book) => (
                <div key={book.id} className=" bg-white rounded-xl shadow-sm">
                  <Link href={`/book-detail/${book.id}`} className="relative h-56 bg-gray-100 overflow-hidden block">
                    {book.coverUrl ? (
                      <img
                        src={book.coverUrl}
                        alt={`Cover for ${book.title}`}
                        className="h-full w-full object-cover rounded-md mb-4 border border-gray-100"
                      />
                    ) : (
                      <div className="h-40 w-full bg-gray-100 rounded-md mb-4 flex items-center justify-center border border-gray-100">
                        <span className="text-gray-400 text-sm font-medium">No Cover</span>
                      </div>
                    )}
                  </Link>
                  <h3 className="font-bold text-lg text-gray-800 truncate text-center">{book.title}</h3>
                  <h3 className="mb-2 text-gray-500 text-sm mt-1 text-center">Author: {book.author}</h3>

                  {isLoggedIn && (
                    <button
                      onClick={async () => {
                        await api.post('/users/favourites', {bookId: book.id});
                        alert('Toggled Favorite!');
                      }}
                      className="mt-4 mb-2 block mx-auto h-10 w-10 rounded-md border border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      ❤
                    </button>
                  )}
                </div>
              ))
            }
          </div>
        )
        }

        <div className="mt-12 mb-8 flex justify-center w-full space-x-6">
          {page > 1 && (
            <button
              onClick={loadLessBook}
              className="px-8 py-3 bg-blue-100 text-blue-700 font-bold rounded-full hover:bg-blue-200 hover:shadow-md transition-all active:scale-95"
            >
              Previous Page
            </button>
          )}

          {totalVisible === 8 && (
            < button
              onClick={loadMoreBook}
              className="px-8 py-3 bg-blue-100 text-blue-700 font-bold rounded-full hover:bg-blue-200 hover:shadow-md transition-all active:scale-95"
            >
              Next Page
            </button>
          )}
        </div>
      </main >
    </div >
  );
}
