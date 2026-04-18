'use client';
import Link from 'next/link';
import {useAuthGuard} from 'hooks/useAuthGuard';

export default function Navbar() {
  const isAuth = useAuthGuard(false);

  const handleSignOut = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">Global Library Hub</h1>

      <div className="flex items-center space-x-6">
        {isAuth ? (
          <>
            <Link href="/upload-book" className="text-sm font-semibold text-blue-700 bg-blue-100 hover:bg-blue-200 px-4 py-2 rounded-md transition-colors">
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
  );
}
