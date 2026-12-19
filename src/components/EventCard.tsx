import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Event } from "../types";

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const navigate = useNavigate();

  return (
    <div
      className="group surface-card cursor-pointer overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)]"
      onClick={() => navigate(`/event/${event.id}`)}
    >
      <div className="h-52 overflow-hidden bg-slate-100">
        <img
          src={event.image}
          alt={event.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-6">
        <h3 className="mb-2 text-xl font-bold tracking-tight text-slate-900">
          {event.name}
        </h3>

        <p className="line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
          {event.description}
        </p>

        <button className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition group-hover:text-emerald-800">
          Lihat Volunteer
          <ArrowUpRight
            size={17}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
};

export default EventCard;
