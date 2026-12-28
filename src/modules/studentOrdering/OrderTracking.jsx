import React from 'react';

// Module 1: Student Ordering (Muhammad Amirul Areef Bin Azlee - A25MJ5038)
export default function OrderTracking({ orders, studentID, onSelectForFeedback }) {
  const myOrders = orders.filter((o) => o.studentID === studentID);

  return (
    <section className="card">
      <h2>My Orders & Live Status</h2>
      {myOrders.length === 0 ? (
        <p className="muted">You have not placed any orders yet.</p>
      ) : (
        <div className="grid">
          {myOrders.map((o) => (
            <div key={o.orderID} className="item-card">
              <div className="row-between">
                <strong>{o.orderReference}</strong>
                <span className="badge badge-info">{o.orderStatus}</span>
              </div>
              <p className="muted">Pickup: {o.pickupTime} • Date: {o.orderDate}</p>
              <p>{o.items.map((i) => `${i.quantity}x ${i.itemName}`).join(', ')}</p>
              <div className="row-between">
                <strong>RM {o.totalAmount.toFixed(2)}</strong>
                {o.orderStatus === 'Completed' && (
                  <button className="btn btn-sm btn-outline" onClick={() => onSelectForFeedback(o)}>
                    Give Feedback
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
