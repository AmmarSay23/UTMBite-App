import React, { useState } from 'react';
import { INITIAL_OUTLETS, INITIAL_MENU, INITIAL_SLOTS, INITIAL_ORDERS, INITIAL_FEEDBACK } from './firebase/config';
import LoginView from './modules/vendorAdmin/LoginView';
import IncomingOrders from './modules/vendorAdmin/IncomingOrders';
import OutletList from './modules/studentOrdering/OutletList';
import MenuBrowser from './modules/studentOrdering/MenuBrowser';
import CartAndCheckout from './modules/studentOrdering/CartAndCheckout';
import OrderTracking from './modules/studentOrdering/OrderTracking';
import VendorMenuManager from './modules/menuAvailability/VendorMenuManager';
import FeedbackForm from './modules/dataReporting/FeedbackForm';
import ReportDashboard from './modules/dataReporting/ReportDashboard';

export default function App() {
  const [user, setUser] = useState(null);
  const [outlets] = useState(INITIAL_OUTLETS);
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [feedback, setFeedback] = useState(INITIAL_FEEDBACK);

  const [selectedOutlet, setSelectedOutlet] = useState(null);
  const [cart, setCart] = useState([]);
  const [feedbackOrder, setFeedbackOrder] = useState(null);
  const [tab, setTab] = useState('main');

  if (!user) return <LoginView onLogin={(u) => { setUser(u); setTab('main'); }} />;

  const addToCart = (item) => {
    if (cart.length > 0 && cart[0].outletID !== item.outletID) {
      if (!window.confirm('Your cart has items from another outlet. Clear cart and add this item?')) return;
      setCart([{ ...item, quantity: 1 }]);
      return;
    }
    setCart((prev) => {
      const found = prev.find((p) => p.itemID === item.itemID);
      if (found) return prev.map((p) => p.itemID === item.itemID ? { ...p, quantity: p.quantity + 1 } : p);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const placeOrder = (slotID) => {
    const slot = slots.find((s) => s.slotID === slotID);
    if (!slot || slot.bookedCount >= slot.capacity) return alert('Selected slot is full.');
    const totalAmount = cart.reduce((s, c) => s + c.price * c.quantity, 0);
    const newOrder = {
      orderID: 'ord-' + Date.now(),
      orderReference: 'UTB-' + String(Math.floor(1000 + Math.random() * 9000)),
      studentID: user.userID,
      outletID: cart[0].outletID,
      slotID,
      pickupTime: slot.pickupTime,
      items: cart.map((c) => ({ itemID: c.itemID, itemName: c.itemName, quantity: c.quantity, itemPrice: c.price })),
      totalAmount,
      orderStatus: 'Pending',
      orderDate: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setSlots((prev) => prev.map((s) => s.slotID === slotID ? { ...s, bookedCount: s.bookedCount + 1, slotStatus: s.bookedCount + 1 >= s.capacity ? 'full' : 'open' } : s));
    setCart([]);
    setSelectedOutlet(null);
    setTab('orders');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <strong>UTMBite</strong> <span className="pill">{user.role.toUpperCase()}</span>
        </div>
        <nav className="row-gap">
          {user.role === 'student' ? (
            <>
              <button className={`nav-btn ${tab === 'main' ? 'active' : ''}`} onClick={() => setTab('main')}>Browse</button>
              <button className={`nav-btn ${tab === 'cart' ? 'active' : ''}`} onClick={() => setTab('cart')}>Cart ({cart.reduce((s, c) => s + c.quantity, 0)})</button>
              <button className={`nav-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>My Orders</button>
            </>
          ) : (
            <>
              {user.role === 'vendor' && (
                <>
                  <button className={`nav-btn ${tab === 'main' ? 'active' : ''}`} onClick={() => setTab('main')}>Incoming Orders</button>
                  <button className={`nav-btn ${tab === 'menu' ? 'active' : ''}`} onClick={() => setTab('menu')}>Manage Menu</button>
                </>
              )}
              <button className={`nav-btn ${tab === 'reports' || user.role === 'admin' ? 'active' : ''}`} onClick={() => setTab('reports')}>Dashboard</button>
            </>
          )}
          <button className="btn btn-sm btn-outline-light" onClick={() => { setUser(null); setCart([]); setSelectedOutlet(null); }}>Logout</button>
        </nav>
      </header>

      <main className="container">
        {user.role === 'student' && tab === 'main' && !selectedOutlet && (
          <OutletList outlets={outlets} onSelectOutlet={setSelectedOutlet} />
        )}
        {user.role === 'student' && tab === 'main' && selectedOutlet && (
          <MenuBrowser outlet={selectedOutlet} menuItems={menuItems} onAddToCart={addToCart} onBack={() => setSelectedOutlet(null)} />
        )}
        {user.role === 'student' && tab === 'cart' && (
          <CartAndCheckout
            cart={cart}
            slots={slots}
            onUpdateQty={(id, q) => q <= 0 ? setCart(cart.filter((c) => c.itemID !== id)) : setCart(cart.map((c) => c.itemID === id ? { ...c, quantity: q } : c))}
            onRemove={(id) => setCart(cart.filter((c) => c.itemID !== id))}
            onPlaceOrder={placeOrder}
          />
        )}
        {user.role === 'student' && tab === 'orders' && !feedbackOrder && (
          <OrderTracking orders={orders} studentID={user.userID} onSelectForFeedback={setFeedbackOrder} />
        )}
        {user.role === 'student' && tab === 'orders' && feedbackOrder && (
          <FeedbackForm
            order={feedbackOrder}
            onSubmitFeedback={(fb) => { setFeedback([fb, ...feedback]); setFeedbackOrder(null); alert('Thank you for your feedback!'); }}
            onCancel={() => setFeedbackOrder(null)}
          />
        )}

        {user.role === 'vendor' && tab === 'main' && (
          <IncomingOrders
            outletID={user.outletID}
            orders={orders}
            onUpdateStatus={(id, st) => setOrders(orders.map((o) => o.orderID === id ? { ...o, orderStatus: st } : o))}
          />
        )}
        {user.role === 'vendor' && tab === 'menu' && (
          <VendorMenuManager
            outletID={user.outletID}
            menuItems={menuItems}
            onAddItem={(item) => setMenuItems([item, ...menuItems])}
            onToggleAvailability={(id) => setMenuItems(menuItems.map((m) => m.itemID === id ? { ...m, availability: m.availability === 'available' ? 'sold_out' : 'available' } : m))}
            onDeactivate={(id) => setMenuItems(menuItems.map((m) => m.itemID === id ? { ...m, isActive: false } : m))}
          />
        )}
        {(user.role === 'admin' || (user.role === 'vendor' && tab === 'reports')) && (
          <ReportDashboard
            orders={user.role === 'vendor' ? orders.filter((o) => o.outletID === user.outletID) : orders}
            feedback={user.role === 'vendor' ? feedback.filter((f) => f.outletID === user.outletID) : feedback}
          />
        )}
      </main>
    </div>
  );
}
