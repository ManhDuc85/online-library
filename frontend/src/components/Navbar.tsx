'use client';
import {logoutAction} from '@/actions/logout.action';
import {useAuth} from '@/providers/AuthProvider';
import Link from 'next/link';
import {useRouter} from 'next/navigation';

export default function Navbar() {
  const {isAuth, setAuthData} = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await logoutAction();
    setAuthData(null);
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">Global Library Hub</h1>

      <div className="flex items-center space-x-6">
        {isAuth ? (
          <>
            <Link
              href="/dashboard"
              className="text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md transition-colors flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analytics
            </Link>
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
