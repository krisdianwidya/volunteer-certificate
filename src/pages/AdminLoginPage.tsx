import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Lock } from "lucide-react";
import toast from "react-hot-toast";

const AdminLoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (login(username, password)) {
      toast.success("Selamat datang kembali, admin!");
      navigate("/admin/dashboard");
    } else {
      toast.error("Nama pengguna atau kata sandi tidak valid");
    }
  };

  return (
    <div className="relative flex min-h-[78vh] items-center justify-center px-4 py-12">
      <div className="absolute inset-x-0 top-20 -z-10 mx-auto h-64 max-w-xl rounded-full bg-emerald-100/60 blur-3xl"></div>
      <div className="surface-card w-full max-w-md p-7 md:p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-8 ring-emerald-50/50">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Masuk Admin
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Kelola acara dan sertifikat volunteer
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700"
            >
              Nama Pengguna
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Kata Sandi
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <button type="submit" className="primary-button mt-2 w-full">
            Masuk
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginPage;
