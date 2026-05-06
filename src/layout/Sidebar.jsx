import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(null);

  const toggle = (menu) => {
    setOpen(open === menu ? null : menu);
  };

  return (
    <aside className="sidebar">
      <div className="brand">Smart Mobility</div>

      {/* DASHBOARD */}
      <div className="menu-group">
        <button
          className="dropdown-title"
          onClick={() => toggle("dashboard")}
        >
          Dashboard
        </button>

        <div className={`dropdown ${open === "dashboard" ? "open" : ""}`}>
          <NavLink to="/" className="menu-link">
            Dashboard
          </NavLink>
        </div>
      </div>

      {/* USER */}
      <div className="menu-group">
        <button className="dropdown-title" onClick={() => toggle("user")}>
          User
        </button>

        <div className={`dropdown ${open === "user" ? "open" : ""}`}>
          <NavLink to="/users" className="menu-link">Users</NavLink>
          <NavLink to="/roles" className="menu-link">Roles</NavLink>
          <NavLink to="/user-roles" className="menu-link">User Roles</NavLink>
          <NavLink to="/permissions" className="menu-link">Permissions</NavLink>
          <NavLink to="/user-permissions" className="menu-link">User Permissions</NavLink>
          <NavLink to="/reports" className="menu-link">Reports</NavLink>
          <NavLink to="/notifications" className="menu-link">Notifications</NavLink>
        </div>
      </div>

      {/* PARKING */}
      <div className="menu-group">
        <button className="dropdown-title" onClick={() => toggle("parking")}>
          Parking
        </button>

        <div className={`dropdown ${open === "parking" ? "open" : ""}`}>
          <NavLink to="/parking-lots" className="menu-link">Parking Lots</NavLink>
          <NavLink to="/parking-zones" className="menu-link">Parking Zones</NavLink>
          <NavLink to="/parking-slots" className="menu-link">Parking Slots</NavLink>
          <NavLink to="/slot-types" className="menu-link">Slot Types</NavLink>
          <NavLink to="/gates" className="menu-link">Gates</NavLink>
          <NavLink to="/booking" className="menu-link">Booking</NavLink>
          <NavLink to="/entry-exit" className="menu-link">Entry & Exit</NavLink>
        </div>
      </div>

      {/* PAYMENT */}
      <div className="menu-group">
        <button className="dropdown-title" onClick={() => toggle("payment")}>
          Payment
        </button>

        <div className={`dropdown ${open === "payment" ? "open" : ""}`}>
          <NavLink to="/payment-tickets" className="menu-link">Tickets</NavLink>
          <NavLink to="/payment-methods" className="menu-link">Methods</NavLink>
          <NavLink to="/payment-transactions" className="menu-link">Transactions</NavLink>
          <NavLink to="/booking-payments" className="menu-link">Booking Payments</NavLink>
          <NavLink to="/subscriptions" className="menu-link">Subscriptions</NavLink>
          <NavLink to="/subscription-payments" className="menu-link">Subscription Payments</NavLink>
          <NavLink to="/invoices" className="menu-link">Invoices</NavLink>
        </div>
      </div>

      {/* STAFF */}
      <div className="menu-group">
        <button className="dropdown-title" onClick={() => toggle("staff")}>
          Staff
        </button>

        <div className={`dropdown ${open === "staff" ? "open" : ""}`}>
          <NavLink to="/staff-attendance" className="menu-link">Attendance</NavLink>
          <NavLink to="/shifts" className="menu-link">Shifts</NavLink>
        </div>
      </div>
    </aside>
  );
}