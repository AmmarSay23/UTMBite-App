import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Module 4: Data & Reporting (Ahmed Samir - A24MJ3021)
export default function ReportDashboard({ orders, feedback }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const statuses = ['Pending', 'Accepted', 'Preparing', 'Ready for Pickup', 'Completed', 'Cancelled'];
  const counts = statuses.map((st) => orders.filter((o) => o.orderStatus === st).length);
  const completedCount = orders.filter((o) => o.orderStatus === 'Completed').length;
  const avgRating = feedback.length
    ? (feedback.reduce((s, f) => s + f.rating, 0) / feedback.length).toFixed(1)
    : 'N/A';

  useEffect(() => {
    if (!canvasRef.current) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: statuses,
        datasets: [{
          label: 'Orders by Status',
          data: counts,
          backgroundColor: ['#D97706', '#2D6CDF', '#A33445', '#2E8B57', '#3C6E47', '#C0392B'],
        }],
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } },
    });
    return () => chartRef.current?.destroy();
  }, [orders]);

  return (
    <section className="card">
      <h2>Dashboard & Summary Reports</h2>
      <div className="kpi-grid">
        <div className="kpi-card"><span className="muted">Total Orders</span><strong>{orders.length}</strong></div>
        <div className="kpi-card"><span className="muted">Completed</span><strong>{completedCount}</strong></div>
        <div className="kpi-card"><span className="muted">Average Rating</span><strong>{avgRating} / 5</strong></div>
      </div>
      <div style={{ maxWidth: 680, margin: '18px 0' }}>
        <canvas ref={canvasRef} />
      </div>
      <h3>Recent Student Feedback</h3>
      {feedback.length === 0 ? (
        <p className="muted">No feedback submitted yet.</p>
      ) : (
        <ul className="fb-list">
          {feedback.map((f) => (
            <li key={f.feedbackID}>
              <strong>{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</strong> — {f.comments || '(No comment)'} <span className="muted">({f.submittedAt})</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
