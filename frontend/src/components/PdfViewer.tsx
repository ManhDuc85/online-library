'use client';

import {useState} from 'react';
import {Document, Page, pdfjs} from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerProps {
  fileUrl: string;
}

export default function PdfViewer({fileUrl}: PdfViewerProps) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({numPages}: {numPages: number}) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function changePage(offset: number) {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  }

  return (
    <div className="flex flex-col items-center bg-gray-50 p-4 sm:p-8 rounded-2xl shadow-inner mt-8">

      {/* PDF Document Container */}
      <div className="border border-gray-200 shadow-xl bg-white max-w-full overflow-hidden">
        <Document
          file={fileUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={
            <div className="flex items-center justify-center p-20 text-gray-500">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading book...
            </div>
          }
          error={<p className="p-20 text-red-500">Failed to load the book. Please try downloading it instead.</p>}
        >
          <Page
            pageNumber={pageNumber}
            renderTextLayer={true}
            renderAnnotationLayer={true}
            width={Math.min(window.innerWidth * 0.9, 800)}
          />
        </Document>
      </div>

      {/* Reader Controls */}
      <div className="flex items-center justify-center gap-6 mt-6 w-full max-w-md p-4 bg-white rounded-xl shadow-sm border border-gray-100">
        <button
          type="button"
          disabled={pageNumber <= 1}
          onClick={() => changePage(-1)}
          className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors font-medium text-gray-700"
        >
          Previous
        </button>

        <p className="text-gray-600 font-medium whitespace-nowrap">
          Page <span className="text-gray-900">{pageNumber || (numPages ? 1 : '--')}</span> of <span className="text-gray-900">{numPages || '--'}</span>
        </p>

        <button
          type="button"
          disabled={pageNumber >= (numPages || 1)}
          onClick={() => changePage(1)}
          className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-100 transition-colors font-medium"
        >
          Next
        </button>
      </div>

    </div>
  );
}
