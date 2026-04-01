import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-col">
          <h3 className="footer-logo">AURA</h3>
          <p className="footer-desc">Premium audio engineering for those who demand the absolute best in life.</p>
          <div className="trust-badges">
            <span className="badge">100% Secure Checkout</span>
            <span className="badge">Worldwide Shipping</span>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a href="#">Headphones</a></li>
            <li><a href="#">Earbuds</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Returns & Exchanges</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container footer-bottom">
        <p>&copy; 2026 AURA Audio Devices. All rights reserved.</p>
        <div className="payment-icons">
          <span>VISA</span>
          <span>MASTERCARD</span>
          <span>AMEX</span>
          <span>PAYPAL</span>
        </div>
      </div>
    </footer>
  )
}
