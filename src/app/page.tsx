import Link from 'next/link';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import BookCard from './components/BookCard';
import Pagination from './components/Pagination';
import {Book} from 'interfaces/book';

interface SearchParams {
  q?: string;
  page?: string;
}

export default async function Home({searchParams}: {searchParams: Promise<SearchParams>}) {

  const resolvedParams = await searchParams;
  const q = resolvedParams.q || '';
  const page = parseInt(resolvedParams.page || '1');

  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3000';
  const res = await fetch(`${backendUrl}/books/search?q=${q}&page=${page}`, {
    cache: 'no-store'
  });

  const books: Book[] = await res.json();
  const totalVisible = books.length;

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Explore All Books</h1>
            <p className="mt-3 text-xl text-gray-500 sm:mt-4">Discover stories, knowledge, and adventures.</p>
          </div>

          <SearchBar initialSearch={q} />
        </div>

        {books.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 border-dashed">
            <p className="text-gray-500 text-lg">Nobody but us chickens here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-6 w-full">
            {books.map((book) => (
              < BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        <Pagination currentPage={page} totalVisible={totalVisible} currentQuery={q} />
      </main>
    </div>
  );
}
