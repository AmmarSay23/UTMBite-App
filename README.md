# UTMBite — Campus Food Pre-Ordering Application (v1.0.0)

**Course:** SCSE 2243 / SECJ 3104 — Application Development  
**Institution:** Universiti Teknologi Malaysia (UTM) — Faculty of Computing / MJIIT  
**Lecturer:** Dr. Halinawati Bt Hirol  

UTMBite is a responsive web application built with **React 18** and **Google Firebase** (Authentication + Cloud Firestore) that enables UTM students to browse campus food outlets, filter menus, place pre-orders with capacity-checked pickup slots, track live order statuses, and submit feedback, while vendors manage menus, availability, incoming orders, and Chart.js analytics.

---

## Project Modules (Index Table)

Quick links to each team member's module, branch, and source scripts:

| Module | Owner (Matric No.) | GitHub Branch | Frontend & Service Scripts |
| :--- | :--- | :--- | :--- |
| **Student Ordering** | Muhammad Amirul Areef Bin Azlee (`A25MJ5038`) | `feature/student-ordering` | [OutletList.jsx](src/modules/studentOrdering/OutletList.jsx), [MenuBrowser.jsx](src/modules/studentOrdering/MenuBrowser.jsx), [CartAndCheckout.jsx](src/modules/studentOrdering/CartAndCheckout.jsx), [OrderTracking.jsx](src/modules/studentOrdering/OrderTracking.jsx) |
| **Menu & Availability** | Houda Maham (`A24MJ4018`) | `feature/menu-availability` | [menuService.js](src/modules/menuAvailability/menuService.js), [VendorMenuManager.jsx](src/modules/menuAvailability/VendorMenuManager.jsx) |
| **Vendor & Administrator** | Ammar Sayed (`A24MJ3027`) | `feature/vendor-admin` | [authService.js](src/modules/vendorAdmin/authService.js), [LoginView.jsx](src/modules/vendorAdmin/LoginView.jsx), [IncomingOrders.jsx](src/modules/vendorAdmin/IncomingOrders.jsx) |
| **Data & Reporting** | Ahmed Samir (`A24MJ3021`) | `feature/data-reporting` | [FeedbackForm.jsx](src/modules/dataReporting/FeedbackForm.jsx), [ReportDashboard.jsx](src/modules/dataReporting/ReportDashboard.jsx) |

---

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
3. Open the local URL shown in your terminal (usually `http://localhost:5173`).

> **Note:** The app includes a built-in **Demo Store** so you can test all Student, Vendor, and Admin flows immediately without configuring Firebase keys. To connect your live Firebase project, add your credentials in `src/firebase/config.js`.
