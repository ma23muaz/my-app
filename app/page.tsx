"use client";

export default function Home() {
  return (
    <div style={{ 
      textAlign: 'center',
      backgroundColor: 'white',
      padding: '60px 40px',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <span style={{ fontSize: '48px' }}>🏠</span>
      </div>
      
      <h1 style={{ 
        fontSize: '3rem', 
        marginBottom: '20px',
        color: '#1a1a2e'
      }}>
        Welcome to Our Website!
      </h1>
      
      <p style={{ 
        fontSize: '1.3rem', 
        color: '#666', 
        lineHeight: '1.8',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        This is the home page of our awesome website built with Next.js!
      </p>
    </div>
  );
}