import React, { useState } from 'react';

// Module 4: Data & Reporting (Ahmed Samir - A24MJ3021)
export default function FeedbackForm({ order, onSubmitFeedback, onCancel }) {
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitFeedback({
      feedbackID: 'fb-' + Date.now(),
      orderID: order.orderID,
      outletID: order.outletID,
      rating: Number(rating),
      comments: comments.trim().slice(0, 500),
      submittedAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <section className="card">
      <h2>Give Feedback — {order.orderReference}</h2>
      <form onSubmit={handleSubmit} className="stack">
        <label>Rating (1 to 5 Stars)</label>
        <select className="input" value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value={5}>5 — Excellent</option>
          <option value={4}>4 — Good</option>
          <option value={3}>3 — Average</option>
          <option value={2}>2 — Poor</option>
          <option value={1}>1 — Very Poor</option>
        </select>
        <label>Comments (optional, max 500 chars)</label>
        <textarea className="input" rows={3} value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Share menu clarity or pickup experience..." />
        <div className="row-gap">
          <button className="btn btn-primary" type="submit">Submit Feedback</button>
          <button className="btn btn-outline" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </section>
  );
}
