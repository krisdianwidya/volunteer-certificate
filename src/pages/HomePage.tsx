import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import EventCard from "../components/EventCard";
import { HeartHandshake } from "lucide-react";
import type { Event } from "../types";

const HomePage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data, error } = await supabase
          .from("events")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setEvents(data);
      } catch (error) {
        console.error("Gagal mengambil data acara:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto flex justify-center px-4 py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 md:px-6 md:py-14">
      <div className="relative mb-12 overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/70 to-slate-50 px-6 py-12 text-center shadow-[0_20px_60px_rgba(16,185,129,0.08)] md:px-12 md:py-16">
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl"></div>
        <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-amber-200/20 blur-3xl"></div>
        <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
          <HeartHandshake size={28} />
        </div>
        <h1 className="relative mb-4 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
          E-Sertifikat GKJW Kertorejo
        </h1>
        <p className="relative mx-auto max-w-3xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
          Website ini dibuat sebagai tanda apresiasi pelayanan. Sertifikat bukan
          tujuan utama, melainkan pengingat atas niat tulus, kesungguhan, dan
          proses belajar dalam melayani. Sertifikat ini juga dapat menjadi
          catatan keaktifan pelayanan yang berguna sebagai nilai tambah di CV
          atau resume di kemudian hari.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
