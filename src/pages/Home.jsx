import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Home.css'

export default function Home() {
  return (
    <div className="home-wrapper">
      <Navbar />
      
      <main>
        <section className="hero-section">
          <div className="hero-bg">
            <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=2000" alt="Premium Audio Equipment" />
            <div className="hero-overlay"></div>
          </div>
          <div className="container hero-content">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-title"
            >
              Elevate Your Senses
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-subtitle"
            >
              Premium acoustic engineering meets unrivaled design. Discover the next generation of spatial audio.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-actions"
            >
              <Link to="/catalog" className="btn btn-primary">Shop Collection</Link>
              <Link to="/about" className="btn btn-secondary">Learn More</Link>
            </motion.div>
          </div>
        </section>

        <section className="section-padding featured-section" id="featured">
          <div className="container">
            <h2 className="section-title">New Arrivals</h2>
            <div className="product-grid">
              {[1, 2, 3, 4].map((item) => (
                <motion.div 
                  key={item} 
                  className="product-card glass-panel"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link to={`/product/${item}`} className="product-link">
                    <div className="product-image">
                      <img src={`https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=600&ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`} alt="Audio Device" />
                      <div className="product-badge">New</div>
                    </div>
                  </Link>
                  <div className="product-info">
                    <p className="product-category">Wireless Audio</p>
                    <h3 className="product-name">Aura Resonance™ Headbar</h3>
                    <div className="product-price">
                      <span className="current-price">$349.00</span>
                    </div>
                    <button className="btn btn-primary btn-full">Quick Add</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding usp-section">
          <div className="container">
            <div className="usp-grid">
              <div className="usp-item">
                <div className="usp-icon">🎧</div>
                <h3>Spatial Audio</h3>
                <p>Immersive 360-degree soundfield.</p>
              </div>
              <div className="usp-item">
                <div className="usp-icon">🔋</div>
                <h3>48Hr Battery</h3>
                <p>Industry-leading uninterrupted playback.</p>
              </div>
              <div className="usp-item">
                <div className="usp-icon">💎</div>
                <h3>Premium Build</h3>
                <p>Aerospace-grade aluminum chassis.</p>
              </div>
              <div className="usp-item">
                <div className="usp-icon">🛡️</div>
                <h3>2-Year Warranty</h3>
                <p>Complete coverage for peace of mind.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding newsletter-section">
          <div className="container">
            <div className="newsletter-box glass-panel">
              <h2>Join the Inner Circle</h2>
              <p>Sign up to receive exclusive offers, early access to new releases, and elite audio insights.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email address" required />
                <button type="submit" className="btn btn-primary">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
