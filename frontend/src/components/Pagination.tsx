'use client';
import {useRouter} from 'next/navigation';

export default function Pagination({currentPage, totalVisible, currentQuery}: any) {
  const router = useRouter();

  return (
    <div className="mt-12 mb-8 flex justify-center w-full space-x-6">
      {currentPage > 1 && (
        <button
          onClick={() => router.push(`/?q=${currentQuery}&page=${currentPage - 1}`)}
          className="px-8 py-3 bg-blue-100 text-blue-700 font-bold rounded-full"
        >
          Previous Page
        </button>
      )}

      {totalVisible === 8 && (
        <button
          onClick={() => router.push(`/?q=${currentQuery}&page=${currentPage + 1}`)}
          className="px-8 py-3 bg-blue-100 text-blue-700 font-bold rounded-full"
        >
          Next Page
        </button>
      )}
    </div>
  );
}
