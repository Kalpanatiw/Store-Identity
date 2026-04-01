import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function GenericPage({ title, children }) {
  return (
    <div className="home-wrapper">
      <Navbar />
      <main style={{ minHeight: '60vh', padding: '150px 5% 50px' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--text-main)' }}>{title}</h1>
          <div style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
