// Firebase configuration & initial seed data for UTMBite
// Replace firebaseConfig values with your Firebase Console project settings when deploying.
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'DEMO_MODE',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'utmbite-demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'utmbite-demo',
};

export const INITIAL_OUTLETS = [
  { outletID: 'out-1', outletName: 'MJIIT Cafe', location: 'Level 1, MJIIT Building', operatingHours: '7:30 AM – 6:00 PM', isOpen: true },
  { outletID: 'out-2', outletName: 'Arked Food Court', location: 'Near Lecture Hall Complex', operatingHours: '8:00 AM – 9:00 PM', isOpen: true },
  { outletID: 'out-3', outletName: 'Kafeteria Residensi', location: 'Residential College', operatingHours: '7:00 AM – 10:00 PM', isOpen: true },
  { outletID: 'out-4', outletName: 'Bistro Menara', location: 'Menara Razak, Ground Floor', operatingHours: '8:00 AM – 5:00 PM', isOpen: false },
];

export const INITIAL_MENU = [
  { itemID: 'm-1', outletID: 'out-1', itemName: 'Nasi Lemak Ayam', description: 'Coconut rice, fried chicken, sambal', price: 6.50, category: 'Rice', dietaryLabel: 'Halal', availability: 'available', isActive: true },
  { itemID: 'm-2', outletID: 'out-1', itemName: 'Mee Goreng Mamak', description: 'Spicy fried yellow noodles', price: 5.00, category: 'Noodles', dietaryLabel: 'Halal', availability: 'available', isActive: true },
  { itemID: 'm-3', outletID: 'out-1', itemName: 'Chicken Chop', description: 'Grilled chicken, fries, coleslaw', price: 9.90, category: 'Western', dietaryLabel: 'Halal', availability: 'sold_out', isActive: true },
  { itemID: 'm-4', outletID: 'out-1', itemName: 'Vegetable Fried Rice', description: 'Fried rice with mixed vegetables', price: 5.50, category: 'Rice', dietaryLabel: 'Vegetarian', availability: 'available', isActive: true },
  { itemID: 'm-5', outletID: 'out-1', itemName: 'Teh Tarik', description: 'Hot pulled milk tea', price: 2.20, category: 'Drinks', dietaryLabel: 'Halal', availability: 'available', isActive: true },
  { itemID: 'm-6', outletID: 'out-2', itemName: 'Ayam Penyet', description: 'Smashed fried chicken with sambal', price: 7.50, category: 'Rice', dietaryLabel: 'Halal', availability: 'available', isActive: true },
  { itemID: 'm-7', outletID: 'out-3', itemName: 'Roti Canai', description: 'Crispy flatbread with dhal curry', price: 1.80, category: 'Breakfast', dietaryLabel: 'Vegetarian', availability: 'available', isActive: true },
];

export const INITIAL_SLOTS = [
  { slotID: 's-1', outletID: 'out-1', pickupTime: '12:00 PM', capacity: 5, bookedCount: 5, slotStatus: 'full' },
  { slotID: 's-2', outletID: 'out-1', pickupTime: '12:30 PM', capacity: 5, bookedCount: 2, slotStatus: 'open' },
  { slotID: 's-3', outletID: 'out-1', pickupTime: '1:00 PM', capacity: 5, bookedCount: 1, slotStatus: 'open' },
  { slotID: 's-4', outletID: 'out-2', pickupTime: '12:30 PM', capacity: 6, bookedCount: 2, slotStatus: 'open' },
  { slotID: 's-5', outletID: 'out-3', pickupTime: '1:00 PM', capacity: 6, bookedCount: 0, slotStatus: 'open' },
];

export const INITIAL_ORDERS = [
  {
    orderID: 'ord-101',
    orderReference: 'UTB-1228-0147',
    studentID: 'stu-1',
    outletID: 'out-1',
    slotID: 's-2',
    pickupTime: '12:30 PM',
    items: [{ itemID: 'm-1', itemName: 'Nasi Lemak Ayam', quantity: 1, itemPrice: 6.50 }],
    totalAmount: 6.50,
    orderStatus: 'Preparing',
    orderDate: '2026-12-28',
  },
  {
    orderID: 'ord-102',
    orderReference: 'UTB-1228-0148',
    studentID: 'stu-1',
    outletID: 'out-1',
    slotID: 's-1',
    pickupTime: '12:00 PM',
    items: [{ itemID: 'm-5', itemName: 'Teh Tarik', quantity: 2, itemPrice: 2.20 }],
    totalAmount: 4.40,
    orderStatus: 'Completed',
    orderDate: '2026-12-28',
  },
];

export const INITIAL_FEEDBACK = [
  { feedbackID: 'fb-1', orderID: 'ord-102', outletID: 'out-1', rating: 5, comments: 'Fast pickup and clear menu!', submittedAt: '2026-12-28' },
];
