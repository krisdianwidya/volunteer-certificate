import React from "react";
import { Volunteer } from "../types";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface VolunteerCardProps {
  volunteer: Volunteer;
}

const VolunteerCard: React.FC<VolunteerCardProps> = ({ volunteer }) => {
  const navigate = useNavigate();
  return (
    <div
      className="surface-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-emerald-200"
    >
      <div className="p-6">
        <h3 className="mb-4 text-xl font-bold tracking-tight text-slate-900">
          {volunteer.name}
        </h3>

        <p className="mb-5 line-clamp-3 min-h-18 text-sm leading-6 text-slate-500">{volunteer.description}</p>

        <button
          onClick={() => navigate(`/detail/${volunteer.id}`)}
          className="primary-button w-full"
        >
          <ArrowUpRight size={16} />
          Lihat Detail Sertifikat
        </button>
      </div>
    </div>
  );
};

export default VolunteerCard;
