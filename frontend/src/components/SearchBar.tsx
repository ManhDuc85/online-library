'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';

export default function SearchBar({initialSearch}: {initialSearch: string}) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);

  const executeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/?q=${searchTerm}&page=1`);
  };

  const resetSearchBar = () => {
    setSearchTerm('');
    router.push(`/?q=&page=1`);
  };

  return (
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
  );
}
