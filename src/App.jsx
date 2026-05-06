import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./page/Dashboard";

/* USER */
import Users from "./page/user/Users";
import Roles from "./page/user/Roles";
import UserRoles from "./page/user/UserRoles";
import Permissions from "./page/user/Permissions";
import UserPermissions from "./page/user/UserPermissions";
import Reports from "./page/user/Reports";
import Notifications from "./page/user/Notifications";

/* PARKING */
import ParkingLots from "./page/parking/ParkingLots";
import ParkingZones from "./page/parking/ParkingZones";
import ParkingSlots from "./page/parking/ParkingSlots";
import SlotTypes from "./page/parking/SlotTypes";
import Gates from "./page/parking/Gates";
import Booking from "./page/parking/Booking";
import EntryExit from "./page/parking/EntryExit";

/* VEHICLE */
import VehicleTypes from "./page/vehicle/VehicleTypes";
import Tickets from "./page/vehicle/Tickets";

/* MEMBERS */
import MemberNotifications from "./page/members/MemberNotifications";
import MemberCards from "./page/members/MemberCards";

/* PAYMENT */
import PaymentTickets from "./page/payment/PaymentTickets";
import PaymentMethods from "./page/payment/PaymentMethods";
import PaymentTransactions from "./page/payment/PaymentTransactions";
import BookingPayments from "./page/payment/BookingPayments";
import Subscriptions from "./page/payment/Subscriptions";
import SubscriptionPayments from "./page/payment/SubscriptionPayments";
import Invoices from "./page/payment/Invoices";

/* STAFF */
import StaffAttendance from "./page/staff/StaffAttendance";
import Shifts from "./page/staff/Shifts";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          {/* USER */}
          <Route path="users" element={<Users />} />
          <Route path="roles" element={<Roles />} />
          <Route path="user-roles" element={<UserRoles />} />
          <Route path="permissions" element={<Permissions />} />
          <Route path="user-permissions" element={<UserPermissions />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />

          {/* PARKING */}
          <Route path="parking-lots" element={<ParkingLots />} />
          <Route path="parking-zones" element={<ParkingZones />} />
          <Route path="parking-slots" element={<ParkingSlots />} />
          <Route path="slot-types" element={<SlotTypes />} />
          <Route path="gates" element={<Gates />} />
          <Route path="booking" element={<Booking />} />
          <Route path="entry-exit" element={<EntryExit />} />

          {/* VEHICLE */}
          <Route path="vehicle-types" element={<VehicleTypes />} />
          <Route path="tickets" element={<Tickets />} />

          {/* MEMBERS */}
          <Route path="member-notifications" element={<MemberNotifications />} />
          <Route path="member-cards" element={<MemberCards />} />

          {/* PAYMENT */}
          <Route path="payment-tickets" element={<PaymentTickets />} />
          <Route path="payment-methods" element={<PaymentMethods />} />
          <Route path="payment-transactions" element={<PaymentTransactions />} />
          <Route path="booking-payments" element={<BookingPayments />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="subscription-payments" element={<SubscriptionPayments />} />
          <Route path="invoices" element={<Invoices />} />

          {/* STAFF */}
          <Route path="staff-attendance" element={<StaffAttendance />} />
          <Route path="shifts" element={<Shifts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}