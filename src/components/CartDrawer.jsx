import React, { useState } from 'react';

function CartDrawer({ isOpen, onClose, cartItems, onAdjustQty, appliedPromo, onApplyPromo, onCheckout }) {
  const [promoInput, setPromoInput] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  // Conditional free shipping over £25
  const deliveryCharge = cartItems.length > 0 && subtotal >= 25.0 ? 0.0 : 2.50;

  // Coupon percentage
  let discountPercent = 0.0;
  if (appliedPromo === 'WELCOME20') {
    discountPercent = 0.20; // 20%
  } else if (appliedPromo === 'VEGAN10') {
    discountPercent = 0.10; // 10%
  } else if (appliedPromo === 'FREECREAM') {
    discountPercent = 0.15; // 15%
  }

  const discountVal = subtotal * discountPercent;
  const grandTotal = cartItems.length > 0 ? (subtotal + deliveryCharge) - discountVal : 0;

  const handleApply = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      onApplyPromo(promoInput.trim().toUpperCase());
      setPromoInput('');
    }
  };

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3 className="cart-title">Your Basket</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close Cart">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Scrollable items */}
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="cart-empty-message">Your basket is empty. Add delicious meals from the menu!</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <span className="cart-item-price">£{(item.price * item.qty).toFixed(2)}</span>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => onAdjustQty(item.id, -1)}>-</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => onAdjustQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Checkout / Totals footer */}
        <div className="cart-footer">
          {/* Coupon Entry */}
          {cartItems.length > 0 && (
            <form onSubmit={handleApply} style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <input 
                type="text" 
                placeholder="PROMO CODE" 
                className="newsletter-input"
                style={{ padding: '8px 12px', textTransform: 'uppercase', borderRadius: '15px' }}
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button 
                type="submit" 
                className="newsletter-btn"
                style={{ padding: '8px 16px', borderRadius: '15px', whiteSpace: 'nowrap' }}
              >
                Apply
              </button>
            </form>
          )}

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>£{subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery Charge</span>
            <span>{cartItems.length > 0 ? (deliveryCharge === 0 ? 'FREE' : `£${deliveryCharge.toFixed(2)}`) : '£0.00'}</span>
          </div>
          {discountVal > 0 && (
            <div className="cart-summary-row" style={{ color: '#22C55E', fontWeight: 600 }}>
              <span>Discount ({appliedPromo})</span>
              <span>-£{discountVal.toFixed(2)}</span>
            </div>
          )}
          <div className="cart-summary-row total">
            <span>Total To Pay</span>
            <span>£{Math.max(0, grandTotal).toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>Proceed To Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
