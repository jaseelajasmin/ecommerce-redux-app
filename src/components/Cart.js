// Cart.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from '../redux/store/slice/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container" style={{width: "100%",
        height: "500px"}}>
      <h2>🛒 Cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.title} 
            <input
              type="number"
              value={item.quantity}
              min="1"
              onChange={(e) =>
                dispatch(updateQuantity({ id: item.id, quantity: +e.target.value }))
              }
            />
            <button onClick={() => dispatch(removeFromCart(item.id))}>❌</button>
          </li>
        ))}
      </ul>

      {items.length > 0 && (
        <>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
        </>
      )}
    </div>
  );
}
