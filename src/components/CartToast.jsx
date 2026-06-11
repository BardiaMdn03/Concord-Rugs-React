import { useCart } from '../context/CartContext';

export default function CartToast() {
  const { toast } = useCart();

  return (
    <div className={`cart-toast${toast.show ? ' show' : ''}`}>
      <div className="cart-toast-icon">
        <svg viewBox="0 0 12 12" fill="none" stroke="#12111A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="2,6 5,9 10,3"/>
        </svg>
      </div>
      <span>"{toast.name}" added</span>
    </div>
  );
}
