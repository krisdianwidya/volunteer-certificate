import React from "react";
import { Link } from "react-router-dom";
import { Users, Calendar, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const AdminDashboardPage: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div className="container mx-auto px-4 py-10 md:px-6">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm font-semibold text-emerald-700">
            Panel Pengelola
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Dasbor Admin
          </h1>
        </div>
        <button
          onClick={logout}
          className="secondary-button text-red-600 hover:border-red-100 hover:bg-red-50"
        >
          <LogOut size={18} className="mr-2" />
          Keluar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Link
          to="/admin/events"
          className="group surface-card p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200"
        >
          <div className="flex items-center">
            <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Kelola Acara</h2>
              <p className="text-gray-600">Tambah, ubah, atau hapus acara</p>
            </div>
          </div>
        </Link>

        <Link
          to="/admin/volunteers"
          className="group surface-card p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200"
        >
          <div className="flex items-center">
            <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Kelola Volunteer
              </h2>
              <p className="text-gray-600">
                Tambah, ubah, atau hapus volunteer
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
