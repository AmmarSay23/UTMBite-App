import React from 'react';
import { NEXT_STATUS } from './authService';

// Module 3: Vendor & Administrator (Ammar Sayed - A24MJ3027)
export default function IncomingOrders({ outletID, orders, onUpdateStatus }) {
  const outletOrders = orders.filter((o) => o.outletID === outletID);

  return (
    <section className="card">
      <h2>Incoming Orders Queue</h2>
      {outletOrders.length === 0 ? (
        <p className="muted">No orders for this outlet yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Reference</th><th>Pickup</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {outletOrders.map((o) => {
              const next = NEXT_STATUS[o.orderStatus];
              return (
                <tr key={o.orderID}>
                  <td><strong>{o.orderReference}</strong></td>
                  <td>{o.pickupTime}</td>
                  <td>{o.items.map((i) => `${i.quantity}x ${i.itemName}`).join(', ')}</td>
                  <td>RM {o.totalAmount.toFixed(2)}</td>
                  <td><span className="badge badge-info">{o.orderStatus}</span></td>
                  <td className="row-gap">
                    {next && (
                      <button className="btn btn-sm btn-ok" onClick={() => onUpdateStatus(o.orderID, next)}>
                        Mark {next}
                      </button>
                    )}
                    {['Pending', 'Accepted', 'Preparing'].includes(o.orderStatus) && (
                      <button className="btn btn-sm btn-danger" onClick={() => onUpdateStatus(o.orderID, 'Cancelled')}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}
