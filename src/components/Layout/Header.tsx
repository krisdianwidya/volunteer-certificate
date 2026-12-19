import React from "react";
import { useNavigate } from "react-router-dom";
import { Award, CalendarDays } from "lucide-react";

const Header: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div
          className="group flex cursor-pointer items-center gap-3"
          onClick={() => navigate("/")}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md">
            <Award size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              GKJW Kertorejo
            </p>
            <h1 className="text-sm font-bold text-slate-900 md:text-lg">
              E-Sertifikat Kepelayanan
            </h1>
          </div>
        </div>
        <nav>
          <ul className="flex items-center gap-2">
            <li>
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                <CalendarDays size={17} />
                Acara
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
