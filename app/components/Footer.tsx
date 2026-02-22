// app/components/Footer.tsx
"use client";

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1a1a2e',
      borderTop: '1px solid #eaeaea',
      padding: '40px 20px 30px',
      textAlign: 'center',
      color: '#fff',
      fontSize: '14px'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        {/* Follow Us Text */}
        <h3 style={{ 
          fontSize: '18px', 
          marginBottom: '20px',
          color: '#fff',
          fontWeight: '500',
          letterSpacing: '1px'
        }}>
          Follow Us On
        </h3>

        {/* Social Media Icons */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'center',
          gap: '25px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          
          {/* Twitter */}
          <a 
            href="#" 
            style={{ textDecoration: 'none' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(29, 161, 242, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(29, 161, 242, 0.3)';
            }}
          >
            <div style={{
              backgroundColor: '#1DA1F2',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(29, 161, 242, 0.3)'
            }}>
              🐦
            </div>
          </a>

          {/* Facebook */}
          <a 
            href="#" 
            style={{ textDecoration: 'none' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(24, 119, 242, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(24, 119, 242, 0.3)';
            }}
          >
            <div style={{
              backgroundColor: '#1877F2',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(24, 119, 242, 0.3)'
            }}>
              📘
            </div>
          </a>

          {/* Telegram */}
          <a 
            href="#" 
            style={{ textDecoration: 'none' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0, 136, 204, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(0, 136, 204, 0.3)';
            }}
          >
            <div style={{
              backgroundColor: '#0088cc',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0, 136, 204, 0.3)'
            }}>
              📱
            </div>
          </a>

          {/* TikTok */}
          <a 
            href="#" 
            style={{ textDecoration: 'none' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
            }}
          >
            <div style={{
              backgroundColor: '#000000',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)'
            }}>
              🎵
            </div>
          </a>

          {/* Instagram */}
          <a 
            href="#" 
            style={{ textDecoration: 'none' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(225, 48, 108, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(225, 48, 108, 0.3)';
            }}
          >
            <div style={{
              background: 'linear-gradient(45deg, #f09433, #d62976, #962fbf, #4f5bd5)',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(225, 48, 108, 0.3)'
            }}>
              📷
            </div>
          </a>
        </div>

        {/* Additional Links */}
        <div style={{
          marginTop: '20px',
          fontSize: '13px',
          color: '#aaa'
        }}>
          <a href="#" style={{ color: '#aaa', margin: '0 10px', textDecoration: 'none' }}>Privacy</a>
          <a href="#" style={{ color: '#aaa', margin: '0 10px', textDecoration: 'none' }}>Terms</a>
          <a href="#" style={{ color: '#aaa', margin: '0 10px', textDecoration: 'none' }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}