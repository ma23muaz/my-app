import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'My Next.js Website',
  description: 'A beautiful Next.js website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ 
        margin: 0, 
        padding: 0,
        fontFamily: 'Arial, sans-serif',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#fafafa',
        color: '#333',
        lineHeight: '1.6'
      }}>
        <Navbar />
        <main style={{ 
          flex: 1,
          padding: '50px 20px',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%'
        }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}