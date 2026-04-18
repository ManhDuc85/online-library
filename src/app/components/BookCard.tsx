'use client';
import Link from 'next/link';
import {useAuthGuard} from 'hooks/useAuthGuard';
import api from 'services/api.service';

export default function BookCard({book}: {book: any}) {
  const isAuth = useAuthGuard(false);

  return (
    <div className="bg-white rounded-xl shadow-sm">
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

      {isAuth && (
        <button
          onClick={async () => {
            await api.post('/favourites', {bookId: book.id});
            alert('Toggled Favorite!');
          }}
          className="mt-4 mb-2 block mx-auto h-10 w-10 rounded-md border border-red-500 text-red-500"
        >
          ❤
        </button>
      )}
    </div>
  );
}
