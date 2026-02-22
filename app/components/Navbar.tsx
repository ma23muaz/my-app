"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  
  const linkStyle = (path: string) => ({
    textDecoration: 'none',
    margin: '0 20px',
    fontSize: '18px',
    fontWeight: pathname === path ? 'bold' : 'normal',
    color: pathname === path ? '#2196F3' : '#333',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 10px',
    borderBottom: pathname === path ? '2px solid #2196F3' : 'none'
  });

  return (
    <nav style={{
      padding: '20px',
      backgroundColor: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      textAlign: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div>
        <h1 style={{ 
          margin: '0 0 15px 0', 
          color: '#1a1a2e',
          fontSize: '28px',
          fontWeight: 'bold'
        }}>
          My Next.js Website
        </h1>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <Link href="/" style={linkStyle('/')}>
            <span style={{ fontSize: '20px' }}>🏠</span> Home
          </Link>
          <Link href="/about" style={linkStyle('/about')}>
            <span style={{ fontSize: '20px' }}>📄</span> About
          </Link>
          <Link href="/contact" style={linkStyle('/contact')}>
            <span style={{ fontSize: '20px' }}>📞</span> Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}