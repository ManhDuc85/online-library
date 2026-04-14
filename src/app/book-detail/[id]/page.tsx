// src/app/books/[id]/page.tsx
'use client';

import {useState, useEffect} from 'react';
import {useParams, useRouter} from 'next/navigation';
import Link from 'next/link';
import api from 'services/api.service';

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverUrl: string;
  fileUrl: string
}

export default function BookDetails() {
  const params = useParams();
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const fetchBookDetails = async () => {
      try {
        const response = await api.get(`/books/${params.id}`);
        setBook(response.data);
      } catch (err: any) {
        console.error("Failed to fetch book:", err);
        setError('Book not found or an error occurred.');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchBookDetails();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{error}</h2>
        <Link href="/" className="text-blue-600 hover:underline">&larr; Back to Library</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-8 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Library
        </Link>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">

          {/* Left Column: Cover Image */}
          <div className="md:w-1/3 bg-gray-100 shrink-0">
            {book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-96 flex items-center justify-center text-gray-400 bg-gray-50">
                <span className="text-lg font-medium">No Cover Available</span>
              </div>
            )}
          </div>

          {/* Right Column: Book Info & Actions */}
          <div className="p-8 md:w-2/3 flex flex-col">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{book.title}</h1>
            <p className="text-xl font-medium text-blue-600 mb-6">
              {book.author ? `by ${book.author}` : 'Unknown Author'}
            </p>

            <div className="prose prose-blue text-gray-600 mb-8 grow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Synopsis</h3>
              <p className="whitespace-pre-line leading-relaxed">
                {book.description || 'No description provided by the uploader.'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-gray-100">
              {book.fileUrl ? (
                <button
                  onClick={async () => {
                    const response = await api.get(`/books/${book.id}/download`);
                    window.open(response.data.url, '_blank');
                  }}
                  className="w-50 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:bg-blue-300"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Read / Download PDF
                </button>
              ) : (
                <button
                  disabled
                  className="inline-flex justify-center items-center px-6 py-3 border border-gray-200 text-base font-medium rounded-md text-gray-400 bg-gray-50 w-full sm:w-auto cursor-not-allowed"
                >
                  No PDF Available
                </button>
              )}

              {isLoggedIn && (
                <button
                  onClick={async () => {
                    await api.post('/users/favourites', {bookId: book.id});
                    alert('Toggled Favorite!');
                  }}
                  className="mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  ❤️ Favourite
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
