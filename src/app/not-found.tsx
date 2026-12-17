import Link from 'next/link';
import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="vi" className="dark">
      <body style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0 }}>
        <div style={{ textAlign: 'center', padding: '24px' }}>
          <p style={{ color: '#dfc492', fontWeight: 600 }}>404</p>
          <h1 style={{ marginTop: '8px' }}>Không tìm thấy trang / Page not found</h1>
          <Link href="/" className="btn" style={{ marginTop: '24px' }}>
            Về trang chủ / Home
          </Link>
        </div>
      </body>
    </html>
  );
}
