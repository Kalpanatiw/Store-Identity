import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import GenericPage from './components/GenericPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/catalog" element={<Home />} />
      <Route path="/about" element={<GenericPage title="Our Story">
        <p>At AURA, we believe that premium audio shouldn't just be heard—it should be felt. Founded in 2024, our engineers have spent decades at the forefront of acoustic research.</p>
        <br/><p>Our mission is to bring professional-grade spatial audio to the modern consumer, packaged in an aesthetic that complements any lifestyle.</p>
      </GenericPage>} />
      <Route path="/contact" element={<GenericPage title="Get in Touch">
        <p>Our concierge team is available 24/7 to assist with your order or any technical inquiries.</p>
        <br/><p><strong>Email:</strong> support@aura-audio.com</p>
        <p><strong>Phone:</strong> +1 (888) 555-AURA</p>
        <p><strong>HQ:</strong> 1245 Innovation Way, Cupertino, CA</p>
      </GenericPage>} />
      <Route path="/faq" element={<GenericPage title="FAQ">
        <h3>How long is shipping?</h3>
        <p>Express shipping typically takes 2-4 business days worldwide.</p>
        <br/>
        <h3>What is spatial audio?</h3>
        <p>Spatial audio creates a 360-degree soundstage that makes you feel like you're in the center of the action.</p>
      </GenericPage>} />
      <Route path="/policies" element={<GenericPage title="Store Policies">
        <h3>Shipping Policy</h3>
        <p>We provide free express shipping on all orders over $200.</p>
        <br/>
        <h3>Returns & Exchanges</h3>
        <p>Items can be returned within 30 days of receipt if they are in original packaging and condition.</p>
      </GenericPage>} />
    </Routes>
  )
}

export default App
