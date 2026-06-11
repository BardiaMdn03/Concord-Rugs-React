import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

function fmt(n) {
  return '$' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function CartItem({ item }) {
  const { removeFromCart, updateQty, changeQty } = useCart();
  const [inputVal, setInputVal] = useState(String(item.qty));

  // Keep local display value in sync when qty changes via +/- buttons
  useEffect(() => {
    setInputVal(String(item.qty));
  }, [item.qty]);

  const commit = () => {
    const n = parseInt(inputVal, 10);
    if (!isNaN(n) && n >= 1) {
      updateQty(item.id, n);
    } else {
      setInputVal(String(item.qty)); // revert invalid input
    }
  };

  return (
    <div className="cart-item">
      <div className="cart-item-thumb">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" fill="#2A2540"/>
          <rect x="4" y="4" width="32" height="32" fill="none" stroke="#C4973A" strokeWidth="1" opacity="0.5"/>
          <circle cx="20" cy="20" r="8" fill="none" stroke="#C4973A" strokeWidth="1" opacity="0.7"/>
          <circle cx="20" cy="20" r="3" fill="#C4973A" opacity="0.8"/>
        </svg>
      </div>
      <div className="cart-item-info">
        <span className="item-tag">{item.tag}</span>
        <h4>{item.name}</h4>
        <div className="cart-item-qty">
          <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
          <input
            className="qty-input"
            type="number"
            min="1"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onBlur={commit}
            onKeyDown={e => e.key === 'Enter' && commit()}
          />
          <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
        </div>
      </div>
      <div className="cart-item-right">
        <span className="cart-item-price">{fmt(item.price * item.qty)}</span>
        <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { cart, isOpen, closeCart, appliedDiscount, calcTotals, applyDiscount } = useCart();
  const [discountCode, setDiscountCode] = useState('');
  const [discountMsg, setDiscountMsg] = useState({ text: '', type: '' });

  const handleApply = () => {
    if (!discountCode.trim()) {
      setDiscountMsg({ text: 'Please enter a code.', type: 'error' });
      return;
    }
    const result = applyDiscount(discountCode);
    if (result.success) {
      setDiscountMsg({ text: `Code "${discountCode.toUpperCase()}" applied — ${result.label}!`, type: 'success' });
    } else {
      setDiscountMsg({ text: `"${discountCode.toUpperCase()}" is not a valid discount code.`, type: 'error' });
    }
  };

  const { subtotal, discount, tax, total } = calcTotals();
  const hasItems = cart.length > 0;

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={closeCart} />
      <div className={`cart-drawer${isOpen ? ' open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="cart-close" onClick={closeCart}>×</button>
        </div>

        <div className="cart-items">
          {!hasItems ? (
            <div className="cart-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
              </svg>
              <p>Your cart is empty.<br />Browse our collections to add pieces.</p>
            </div>
          ) : (
            cart.map(item => <CartItem key={item.id} item={item} />)
          )}
        </div>

        <div className="cart-footer">
          <div className="discount-row">
            <input
              className="discount-input"
              type="text"
              placeholder="Discount code"
              value={discountCode}
              onChange={e => setDiscountCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleApply()}
            />
            <button className="discount-apply" onClick={handleApply}>Apply</button>
          </div>
          {discountMsg.text && (
            <div className={`discount-msg ${discountMsg.type}`}>{discountMsg.text}</div>
          )}

          {hasItems && (
            <div className="cart-totals">
              <div className="cart-totals-row">
                <span>Subtotal</span><span>{fmt(subtotal)}</span>
              </div>
              {appliedDiscount && discount > 0 && (
                <div className="cart-totals-row">
                  <span>Discount ({appliedDiscount.label})</span>
                  <span className="savings">−{fmt(discount)}</span>
                </div>
              )}
              <div className="cart-totals-row">
                <span>Tax (13% HST)</span><span>{fmt(tax)}</span>
              </div>
              <div className="cart-totals-row total">
                <span>Total</span><span>{fmt(total)}</span>
              </div>
            </div>
          )}

          <button
            className="cart-checkout"
            disabled={!hasItems}
            onClick={() => alert('Checkout coming soon!')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}
