import { motion } from 'framer-motion'
import { Star, Shield, Truck, RotateCcw, ChevronRight, ChevronLeft } from 'lucide-react'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ProductDetails.css'

export default function ProductDetails() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('M')
  
  const images = [
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800"
  ]

  return (
    <div className="product-page-wrapper">
      <Navbar />
      
      <main className="container product-main">
        <div className="breadcrumb">
          <a href="/">Home</a> <ChevronRight size={14} /> <span>Wireless Audio</span> <ChevronRight size={14} /> <span>Aura Resonance™ Headbar</span>
        </div>

        <div className="product-layout">
          <div className="product-media">
            <div className="main-image glass-panel">
              <img src={images[selectedImage]} alt="Aura Resonance" />
            </div>
            <div className="thumbnail-grid">
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumb-item ${selectedImage === idx ? 'active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img} alt={`Thumb ${idx}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="product-info-panel">
            <div className="product-header">
              <div className="rating">
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <span>(128 Reviews)</span>
              </div>
              <h1 className="p-title">Aura Resonance™ Headbar</h1>
              <p className="p-price">$349.00</p>
            </div>

            <div className="p-description">
              <p>Experience sound like never before. The Aura Resonance™ features our proprietary spatial audio engine, delivering 360-degree immersion in a lightweight, aerospace-grade chassis.</p>
            </div>

            <div className="p-variants">
              <div className="variant-group">
                <label>Color: Matte Midnight</label>
                <div className="color-swatches">
                  <div className="swatch active" style={{ backgroundColor: '#08080a' }}></div>
                  <div className="swatch" style={{ backgroundColor: '#a1a1aa' }}></div>
                </div>
              </div>

              <div className="variant-group">
                <label>Size</label>
                <div className="size-buttons">
                  {['S', 'M', 'L'].map(size => (
                    <button 
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-actions">
              <button className="btn btn-primary btn-full atc-btn">Add to Cart</button>
              <button className="btn btn-secondary btn-full">Buy It Now</button>
            </div>

            <div className="p-perks">
              <div className="perk-item">
                <Truck size={20} />
                <span>Free Express Shipping</span>
              </div>
              <div className="perk-item">
                <RotateCcw size={20} />
                <span>30-Day Risk-Free Trial</span>
              </div>
              <div className="perk-item">
                <Shield size={20} />
                <span>2-Year Warranty Included</span>
              </div>
            </div>
          </div>
        </div>

        <section className="product-details-content section-padding">
          <div className="content-grid">
            <div className="content-text">
              <h2>Mastered for Perfection</h2>
              <p>Every component in the Aura Resonance™ is hand-picked for its acoustic properties. From the custom-tuned 45mm drivers to the precision-milled aluminum housing, we leave no detail to chance.</p>
            </div>
            <div className="content-image glass-panel">
              <img src="https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&q=80&w=800" alt="Tech" />
            </div>
          </div>
        </section>

        <section className="bundles-section section-padding">
          <h2 className="section-title">Frequently Bought Together</h2>
          <div className="bundle-container glass-panel">
            <div className="bundle-products">
              <div className="b-item"><img src={images[0]} alt="P1" /></div>
              <div className="b-plus">+</div>
              <div className="b-item"><img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400" alt="P2" /></div>
            </div>
            <div className="bundle-info">
              <p>Total Price: <span className="p-price">$428.00</span></p>
              <button className="btn btn-primary">Add Bundle to Cart</button>
            </div>
          </div>
        </section>

        <section className="reviews-section section-padding">
          <h2 className="section-title">Customer Feedback</h2>
          <div className="reviews-grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="review-card glass-panel">
                <div className="review-stars">
                  <Star size={12} fill="var(--accent)" color="var(--accent)" />
                  <Star size={12} fill="var(--accent)" color="var(--accent)" />
                  <Star size={12} fill="var(--accent)" color="var(--accent)" />
                  <Star size={12} fill="var(--accent)" color="var(--accent)" />
                  <Star size={12} fill="var(--accent)" color="var(--accent)" />
                </div>
                <h4>Verified Purchase</h4>
                <p>"The soundstage is incredible. It feels like I'm in the front row of a concert every time I put them on."</p>
                <span className="reviewer">- Michael R.</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="sticky-atc glass-panel">
        <div className="container s-atc-content">
          <div className="s-product-info">
            <img src={images[0]} alt="Mini" />
            <div>
              <p className="s-name">Aura Resonance™ Headbar</p>
              <p className="s-price">$349.00</p>
            </div>
          </div>
          <button className="btn btn-primary">Add to Cart</button>
        </div>
      </div>

      <Footer />
    </div>
  )
}
