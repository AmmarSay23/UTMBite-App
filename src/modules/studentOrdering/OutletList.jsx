import React, { useState } from 'react';

// Module 1: Student Ordering (Muhammad Amirul Areef Bin Azlee - A25MJ5038)
export default function OutletList({ outlets, onSelectOutlet }) {
  const [query, setQuery] = useState('');
  const filtered = outlets.filter(
    (o) =>
      o.outletName.toLowerCase().includes(query.toLowerCase()) ||
      o.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="card">
      <h2>Participating Campus Outlets</h2>
      <input
        className="input"
        placeholder="Search outlets or campus location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {filtered.length === 0 ? (
        <p className="muted">No outlets match your search.</p>
      ) : (
        <div className="grid">
          {filtered.map((o) => (
            <div key={o.outletID} className="item-card">
              <div className="row-between">
                <h3>{o.outletName}</h3>
                <span className={`badge ${o.isOpen ? 'badge-ok' : 'badge-muted'}`}>
                  {o.isOpen ? 'OPEN' : 'CLOSED'}
                </span>
              </div>
              <p className="muted">{o.location}</p>
              <p className="muted">{o.operatingHours}</p>
              <button
                className="btn btn-primary"
                disabled={!o.isOpen}
                onClick={() => onSelectOutlet(o)}
              >
                {o.isOpen ? 'Browse Menu' : 'Currently Closed'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
