import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html lang="vi" className="dark">
      <body className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 dark:bg-[#09090b] dark:text-slate-100">
        <div className="text-center">
          <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">
            404
          </p>
          <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Back to Home
          </Link>
        </div>
      </body>
    </html>
  );
}
