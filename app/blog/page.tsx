export default function Blog() {
  const blogPosts = [
    { id: 1, title: 'Getting Started with Next.js', date: '2024-01-15' },
    { id: 2, title: 'Understanding TypeScript', date: '2024-01-20' },
    { id: 3, title: 'Building Modern Web Apps', date: '2024-01-25' }
  ];

  return (
    <div style={{ padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Blog</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '30px' }}>
        Welcome to our blog! Here you'll find the latest articles and updates.
      </p>
      
      {blogPosts.map(post => (
        <article key={post.id} style={{
          border: '1px solid #eaeaea',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h2 style={{ margin: '0 0 10px 0' }}>{post.title}</h2>
          <p style={{ color: '#999', fontSize: '0.9rem' }}>{post.date}</p>
        </article>
      ))}
    </div>
  );
}