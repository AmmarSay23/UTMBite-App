// Module 3: Vendor & Administrator (Ammar Sayed - A24MJ3027)
export const DEMO_USERS = [
  { userID: 'stu-1', name: 'Ammar (Student)', email: 'student@graduate.utm.my', password: 'password123', role: 'student', studentID: 'A24MJ3027' },
  { userID: 'ven-1', name: 'MJIIT Cafe Staff', email: 'vendor@mjiitcafe.my', password: 'password123', role: 'vendor', staffID: 'STF-01', outletID: 'out-1' },
  { userID: 'adm-1', name: 'UTMBite Admin', email: 'admin@utm.my', password: 'password123', role: 'admin', staffID: 'ADM-01' },
];

export function authenticateUser(email, password) {
  const user = DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
  if (!user) return { error: 'Invalid email or password.' };
  return { user };
}

export const NEXT_STATUS = {
  Pending: 'Accepted',
  Accepted: 'Preparing',
  Preparing: 'Ready for Pickup',
  'Ready for Pickup': 'Completed',
};
