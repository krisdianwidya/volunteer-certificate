import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { Download, FileImage } from "lucide-react";

type Volunteer = {
  id: string;
  name: string;
  description: string;
  certificate_image: string | null;
};

export default function VolunteerDetail() {
  const { id } = useParams<{ id: string }>();

  const [volunteer, setVolunteer] = useState<Volunteer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchVolunteer = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("volunteers")
        .select("id, name, description, certificate_image")
        .eq("id", id)
        .single();

      if (error) {
        setError("Volunteer tidak ditemukan");
        setVolunteer(null);
      } else {
        setVolunteer(data);
      }

      setLoading(false);
    };

    fetchVolunteer();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <p className="text-sm text-slate-500">Memuat detail volunteer...</p>
      </div>
    );
  }

  if (error || !volunteer) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <p className="mb-4 text-sm font-medium text-red-600">{error}</p>
        <Link
          to="/"
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const handleDownload = async () => {
    if (!volunteer?.certificate_image) return;

    const response = await fetch(volunteer.certificate_image);
    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `certificate-${volunteer.name}.jpg`;
    document.body.appendChild(a);
    a.click();

    a.remove();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-[70vh] px-4 py-10 md:px-6">
      <div className="mx-auto max-w-5xl surface-card overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 to-emerald-500 p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            {volunteer.name}
          </h1>
        </div>

        {/* Konten */}
        <div className="grid gap-8 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-8">
          {/* Pratinjau Sertifikat */}
          <div className="flex flex-col">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
              Pratinjau Sertifikat
            </h2>

            {volunteer.certificate_image ? (
              <img
                src={volunteer.certificate_image}
                alt="Sertifikat"
                className="max-h-[520px] w-full rounded-xl border border-slate-200 bg-slate-50 object-contain shadow-sm"
              />
            ) : (
              <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-slate-400">
                <FileImage size={28} />
                <span className="text-sm">
                  Gambar sertifikat tidak tersedia
                </span>
              </div>
            )}

            {volunteer.certificate_image && (
              <button onClick={handleDownload} className="primary-button mt-4">
                <Download size={17} />
                Unduh Sertifikat
              </button>
            )}
          </div>

          {/* Informasi Volunteer */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
              Informasi Volunteer
            </h2>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              <div className="p-4">
                <p className="text-sm text-gray-500">Nama</p>
                <p className="font-medium">{volunteer.name}</p>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-500">Deskripsi</p>
                <p className="leading-relaxed">
                  {volunteer.description || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 p-5 text-center">
          <Link
            to="/"
            className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            ← Kembali Ke Halaman Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
