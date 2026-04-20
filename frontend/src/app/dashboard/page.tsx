// src/app/dashboard/page.tsx
import AnalyticsCharts from '@/components/AnalyticsCharts';
import Link from 'next/link';

async function fetchRecentStats() {
  const backendUrl =
    process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:3000';
  const res = await fetch(`${backendUrl}/category-stats/recent`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch analytics data');
  }

  return res.json();
}

export default async function DashboardPage() {
  const statsData = await fetchRecentStats();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Books Analytics</h1>
          <p className="text-gray-500 mt-2">Monitoring book category views over the last 30 minutes.</p>
        </header>

        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-8 transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Library
        </Link>

        {statsData.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-500">No data recorded in the last 30 minutes!</p>
          </div>
        ) : (
          <AnalyticsCharts data={statsData} />
        )}
      </div>
    </div>
  );
}
