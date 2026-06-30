import DownloadButton from '@/components/DownloadButton';
import FavouriteButton from '@/components/FavouriteButton';
import PdfViewer from '@/components/PdfViewer';
import {getServerSession} from '@/lib/serverAuth';
import Link from 'next/link';
import {notFound} from 'next/navigation';

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  coverUrl: string;
  fileUrl: string;
}

export default async function BookDetails({params}: {params: Promise<{id: string}>}) {
  const {id} = await params;
  const session = await getServerSession();
  const isAuth = session.isAuth;

  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3000';

  const res = await fetch(`${backendUrl}/books/${id}`, {
    cache: 'no-store'
  });
  if (!res.ok) {
    return notFound();
  }

  const book = await res.json() as Book;
  let finalPdfUrl = book.fileUrl;
  const signedRes = await fetch(`${backendUrl}/cloudinary/read-url?fileUrl=${encodeURIComponent(book.fileUrl)}`, {
    cache: 'no-store',
  });

  if (signedRes.ok) {
    const data = await signedRes.json();
    finalPdfUrl = data.url;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-8 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Library
        </Link>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-gray-100 shrink-0">
            {book.coverUrl ? (
              <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-96 flex items-center justify-center text-gray-400 bg-gray-50">
                <span className="text-lg font-medium">No Cover Available</span>
              </div>
            )}
          </div>

          <div className="p-8 md:w-2/3 flex flex-col">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{book.title}</h1>
            <p className="text-xl font-medium text-blue-600 mb-6">
              {book.author ? `by ${book.author}` : 'Unknown Author'} - {book.category ? `Category: ${book.category}` : 'Unclassified'}
            </p>

            <div className="prose prose-blue text-gray-600 mb-8 grow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Synopsis</h3>
              <p className="whitespace-pre-line leading-relaxed">
                {book.description || 'No description provided by the uploader.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-6 border-t border-gray-100">
              <DownloadButton bookId={book.id} />
              {isAuth && <FavouriteButton bookId={book.id} />}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Read Online</h2>
          <PdfViewer fileUrl={finalPdfUrl} />
        </div>

      </div>
    </div>
  );
}
