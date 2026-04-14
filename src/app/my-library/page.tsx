// src/app/my-library/page.tsx
'use client';

import {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
import api from 'services/api.service';

interface Book {
  id: string;
  title: string;
  description?: string;
  coverUrl: string;
}

export default function MyLibraryPage() {
  const router = useRouter();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Seperate token parts
        const payloadBase64 = token.split('.')[1];
        const decodedPayload = JSON.parse(atob(payloadBase64));

        if (decodedPayload.email) {
          setEmail(decodedPayload.email);
        }
      } catch (error) {
        console.error("Failed to decode user email from token", error);
      }
    }

    const fetchMyBooks = async () => {
      try {
        const response = await api.get('/users/favourites', {
          params: {
            filter: '{"include":[{"relation":"book"}]}'
          }
        });

        if (response.data.length > 0 && response.data[0].book) {
          const unwrappedBooks = response.data.map((fav: any) => fav.book);
          setBooks(unwrappedBooks);
        } else {
          setBooks(response.data);
        }

      } catch (err: any) {
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          router.push('/login');
        } else {
          console.error("Failed to fetch my library", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchMyBooks();
  }, [router]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><p className="animate-pulse">Loading Your Collection...</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">{email}'s Collection</h1>
        <div className="flex space-x-4">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
            Back to Global Library
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Books You Saved</h2>

        {books.length === 0 ? (
          <p className="text-gray-500 text-center py-12 bg-white rounded-xl shadow-sm">
            Your library is empty. Go favorite some books!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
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
                <h3 className="font-bold text-lg text-gray-800">{book.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{book.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
