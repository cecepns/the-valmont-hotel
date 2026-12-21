import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const metadata = {
  title: "Hotel Management Admin & Hostex Channel Manager",
  description:
    "Property Management System demo for The Valmont Hotel featuring reservation tape chart calendar, CRUD reservations, housekeeping inventory, and Hostex OTA channel integration.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
