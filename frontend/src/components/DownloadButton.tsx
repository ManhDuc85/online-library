'use client';

import api from '@/services/api.service';

export default function DownloadButton({bookId}: {bookId: string}) {
  const handleDownload = async () => {
    try {
      const response = await api.get(`/books/${bookId}/download`);
      if (response.data && response.data.url) {
        window.open(response.data.url, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      console.error("Failed to fetch download link", error);
      alert("Could not open the book. Please try again.");
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="w-50 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:bg-blue-300"
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Read / Download PDF
    </button>
  );
}
