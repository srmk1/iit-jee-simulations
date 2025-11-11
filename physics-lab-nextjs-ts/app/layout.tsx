import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Physics Lab — Next.js + TS',
  description: 'Interactive physics simulations (SVG + Canvas)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <h1 className="hdr" style={{ fontSize: 32 }}>Physics Lab — Next.js + TS</h1>
          <p className="small">SVG diagrams + Canvas animations. Generated starter project.</p>
          {children}
        </div>
      </body>
    </html>
  );
}
