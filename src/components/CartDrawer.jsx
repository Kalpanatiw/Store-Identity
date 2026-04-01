import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Trash2 } from 'lucide-react'
import './CartDrawer.css'

export default function CartDrawer({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="cart-overlay"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-drawer"
          >
            <div className="cart-header">
              <div className="cart-title">
                <ShoppingBag size={20} />
                <span>Your Cart (0)</span>
              </div>
              <button className="close-btn" onClick={onClose}><X size={24} /></button>
            </div>

            <div className="cart-items">
              <div className="empty-cart">
                <p>Your cart is currently empty.</p>
                <button className="btn btn-primary" onClick={onClose}>Continue Shopping</button>
              </div>
            </div>

            <div className="cart-footer">
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>$0.00</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>$0.00</span>
                </div>
              </div>
              <button className="btn btn-primary btn-full">Checkout Now</button>
              <p className="shipping-note">Taxes and shipping calculated at checkout</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
