import React, { useState, useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Breadcrumbs from "../components/Breadcrumbs";
import VolunteerCard from "../components/VolunteerCard";

import SearchBar from "../components/SearchBar";
import { Event, Volunteer } from "../types";
import { Users, Award } from "lucide-react";

const EventDetailsPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    const fetchEventAndVolunteers = async () => {
      try {
        // Fetch event details
        const { data: eventData, error: eventError } = await supabase
          .from("events")
          .select("*")
          .eq("id", eventId)
          .single();

        if (eventError) throw eventError;
        setEvent(eventData);

        // Fetch volunteers for this event
        const { data: volunteersData, error: volunteersError } = await supabase
          .from("volunteers")
          .select("*")
          .eq("event_id", eventId)
          .order("name");

        if (volunteersError) throw volunteersError;
        setVolunteers(volunteersData);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      fetchEventAndVolunteers();
    }
  }, [eventId]);

  const filteredVolunteers = useMemo(() => {
    return volunteers.filter(
      (volunteer) =>
        volunteer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        volunteer.description
          .toLowerCase()
          .includes(searchQuery.toLowerCase()),
    );
  }, [volunteers, searchQuery]);

  if (loading) {
    return (
      <div className="container mx-auto flex justify-center px-4 py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!event)
    return (
      <div className="container mx-auto px-4 py-20 text-center text-slate-500">
        Acara tidak ditemukan
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <Breadcrumbs
        items={[{ label: event.name, path: `/event/${event.id}` }]}
      />

      <div className="mb-8 surface-card overflow-hidden">
        <div className="relative h-72 overflow-hidden">
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              {event.name}
            </h1>
            <div className="flex items-center text-sm font-semibold text-emerald-200">
              <Users size={18} className="mr-2" />
              <span>{filteredVolunteers.length} Volunteer</span>
            </div>
          </div>
        </div>

        <p className="p-6 text-sm leading-7 text-slate-600 md:px-8">
          {event.description}
        </p>
      </div>

      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center">
          <Award size={24} className="text-emerald-600 mr-2" />
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Volunteer Kami
          </h2>
        </div>
        <SearchBar onSearch={setSearchQuery} placeholder="Cari volunteer..." />
      </div>

      {filteredVolunteers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVolunteers.map((volunteer) => (
            <VolunteerCard key={volunteer.id} volunteer={volunteer} />
          ))}
        </div>
      ) : (
        <div className="surface-card text-center py-12">
          <p className="text-slate-500">
            Tidak ada volunteer yang sesuai dengan kriteria pencarian.
          </p>
        </div>
      )}
    </div>
  );
};

export default EventDetailsPage;
