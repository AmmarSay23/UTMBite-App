import React, { useState } from 'react';

// Module 1: Student Ordering (Muhammad Amirul Areef Bin Azlee - A25MJ5038)
export default function MenuBrowser({ outlet, menuItems, onAddToCart, onBack }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [dietary, setDietary] = useState('All');

  const categories = ['All', 'Rice', 'Noodles', 'Western', 'Breakfast', 'Drinks'];
  const items = menuItems.filter((it) => {
    if (it.outletID !== outlet.outletID || !it.isActive) return false;
    if (category !== 'All' && it.category !== category) return false;
    if (dietary !== 'All' && it.dietaryLabel !== dietary) return false;
    if (search && !it.itemName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <section className="card">
      <div className="row-between">
        <div>
          <h2>{outlet.outletName}</h2>
          <p className="muted">{outlet.location} • {outlet.operatingHours}</p>
        </div>
        <button className="btn btn-outline" onClick={onBack}>All Outlets</button>
      </div>

      <div className="filters">
        <input
          className="input"
          placeholder="Search menu items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={dietary} onChange={(e) => setDietary(e.target.value)}>
          <option value="All">All Dietary</option>
          <option value="Halal">Halal</option>
          <option value="Vegetarian">Vegetarian</option>
        </select>
      </div>

      {items.length === 0 ? (
        <p className="muted">No items match your search.</p>
      ) : (
        <div className="grid">
          {items.map((it) => {
            const soldOut = it.availability === 'sold_out';
            return (
              <div key={it.itemID} className="item-card">
                <div className="row-between">
                  <h3>{it.itemName}</h3>
                  <span className={`badge ${soldOut ? 'badge-bad' : 'badge-ok'}`}>
                    {soldOut ? 'Sold Out' : 'Available'}
                  </span>
                </div>
                <p className="muted">{it.description}</p>
                <div className="row-between">
                  <strong>RM {it.price.toFixed(2)}</strong>
                  {it.dietaryLabel && <span className="badge badge-info">{it.dietaryLabel}</span>}
                </div>
                <button
                  className="btn btn-primary"
                  disabled={soldOut}
                  onClick={() => onAddToCart(it)}
                >
                  {soldOut ? 'Unavailable' : '+ Add to Cart'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
