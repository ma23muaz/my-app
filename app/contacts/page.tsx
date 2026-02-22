"use client";

import Link from 'next/link';

export default function Contact() {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '50px',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <span style={{ fontSize: '48px' }}>📞</span>
      </div>
      
      <h1 style={{ 
        fontSize: '2.5rem', 
        marginBottom: '20px',
        color: '#1a1a2e',
        textAlign: 'center'
      }}>
        Contact Us
      </h1>
      
      <p style={{ 
        fontSize: '1.2rem', 
        lineHeight: '1.8', 
        color: '#555',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        Get in touch with us for any questions or inquiries.
      </p>
      
      <div style={{ 
        padding: '30px',
        backgroundColor: '#f8f9fa',
        borderRadius: '15px',
        marginBottom: '40px'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px',
          marginBottom: '20px',
          padding: '10px',
          borderBottom: '1px solid #eaeaea'
        }}>
          <span style={{ fontSize: '24px' }}>✉️</span>
          <div>
            <strong>Email:</strong> contact@example.com
          </div>
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px',
          marginBottom: '20px',
          padding: '10px',
          borderBottom: '1px solid #eaeaea'
        }}>
          <span style={{ fontSize: '24px' }}>📱</span>
          <div>
            <strong>Phone:</strong> (555) 123-4567
          </div>
        </div>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '15px',
          padding: '10px'
        }}>
          <span style={{ fontSize: '24px' }}>📍</span>
          <div>
            <strong>Address:</strong> 123 Main Street, City, Country
          </div>
        </div>
      </div>
      
      <div style={{ textAlign: 'center' }}>
        <Link 
          href="/" 
          style={{ 
            color: '#2196F3', 
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 30px',
            border: '2px solid #2196F3',
            borderRadius: '30px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2196F3';
            e.currentTarget.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#2196F3';
          }}
        >
          <span style={{ fontSize: '18px' }}>🏠</span> Back To Home
        </Link>
      </div>
    </div>
  );
}