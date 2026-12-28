import React, { useState } from 'react';
import { validateMenuItem, createMenuItemRecord } from './menuService';

// Module 2: Menu & Availability (Houda Maham - A24MJ4018)
export default function VendorMenuManager({ outletID, menuItems, onAddItem, onToggleAvailability, onDeactivate }) {
  const [form, setForm] = useState({ itemName: '', description: '', price: '', category: 'Rice', dietaryLabel: 'Halal' });
  const [err, setErr] = useState('');
  const outletMenu = menuItems.filter((m) => m.outletID === outletID && m.isActive);

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validateMenuItem(form);
    if (v) return setErr(v);
    setErr('');
    onAddItem(createMenuItemRecord(outletID, form));
    setForm({ itemName: '', description: '', price: '', category: 'Rice', dietaryLabel: 'Halal' });
  };

  return (
    <section className="card">
      <h2>Manage Menu & Availability</h2>
      <form onSubmit={handleSubmit} className="filters">
        <input className="input" placeholder="Item name *" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} />
        <input className="input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="input" type="number" step="0.10" placeholder="Price (RM) *" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option>Rice</option><option>Noodles</option><option>Western</option><option>Breakfast</option><option>Drinks</option>
        </select>
        <button className="btn btn-primary" type="submit">Save Item</button>
      </form>
      {err && <p className="error-text">{err}</p>}

      <table className="table">
        <thead>
          <tr><th>Item</th><th>Category</th><th>Price</th><th>Availability</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {outletMenu.map((m) => (
            <tr key={m.itemID}>
              <td><strong>{m.itemName}</strong></td>
              <td>{m.category}</td>
              <td>RM {m.price.toFixed(2)}</td>
              <td>
                <button className={`btn btn-sm ${m.availability === 'available' ? 'btn-ok' : 'btn-danger'}`} onClick={() => onToggleAvailability(m.itemID)}>
                  {m.availability === 'available' ? 'Available' : 'Sold Out'}
                </button>
              </td>
              <td>
                <button className="btn btn-sm btn-outline" onClick={() => onDeactivate(m.itemID)}>Deactivate</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
