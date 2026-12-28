import React, { useState } from 'react';

// Module 1: Student Ordering (Muhammad Amirul Areef Bin Azlee - A25MJ5038)
export default function CartAndCheckout({ cart, slots, onUpdateQty, onRemove, onPlaceOrder }) {
  const [selectedSlot, setSelectedSlot] = useState('');
  const [error, setError] = useState('');

  const outletID = cart[0]?.outletID;
  const outletSlots = slots.filter((s) => s.outletID === outletID);
  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  const handleConfirm = () => {
    if (!selectedSlot) {
      setError('Please select an available pickup time slot.');
      return;
    }
    setError('');
    onPlaceOrder(selectedSlot);
    setSelectedSlot('');
  };

  if (cart.length === 0) {
    return (
      <section className="card">
        <h2>My Cart & Checkout</h2>
        <p className="muted">Your cart is empty. Browse an outlet menu to add food items.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>My Cart & Checkout</h2>
      <div className="cart-list">
        {cart.map((c) => (
          <div key={c.itemID} className="row-between cart-row">
            <div>
              <strong>{c.itemName}</strong>
              <p className="muted">RM {c.price.toFixed(2)} each</p>
            </div>
            <div className="row-gap">
              <button className="btn btn-sm" onClick={() => onUpdateQty(c.itemID, c.quantity - 1)}>-</button>
              <span>{c.quantity}</span>
              <button className="btn btn-sm" onClick={() => onUpdateQty(c.itemID, c.quantity + 1)}>+</button>
              <button className="btn btn-sm btn-danger" onClick={() => onRemove(c.itemID)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Select Pickup Time Slot</h3>
      <div className="slot-grid">
        {outletSlots.map((s) => {
          const left = s.capacity - s.bookedCount;
          const full = left <= 0 || s.slotStatus === 'full';
          return (
            <button
              key={s.slotID}
              disabled={full}
              className={`slot-btn ${selectedSlot === s.slotID ? 'slot-active' : ''}`}
              onClick={() => setSelectedSlot(s.slotID)}
            >
              <strong>{s.pickupTime}</strong>
              <small>{full ? 'Full' : `${left} left`}</small>
            </button>
          );
        })}
      </div>
      <p className="muted" style={{ marginTop: 8 }}>
        Note: Pickup times depend on vendor preparation. Payment is made at the outlet upon pickup.
      </p>
      {error && <p className="error-text">{error}</p>}

      <div className="row-between" style={{ marginTop: 14 }}>
        <strong>Total: RM {total.toFixed(2)}</strong>
        <button className="btn btn-primary" onClick={handleConfirm}>Confirm Order</button>
      </div>
    </section>
  );
}
