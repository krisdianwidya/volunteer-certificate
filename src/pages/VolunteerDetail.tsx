import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

type Volunteer = {
  id: string;
  name: string;
  year: number;
  role: string;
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
        .select("id, name, year, role, description, certificate_image")
        .eq("id", id)
        .single();

      if (error) {
        setError("Volunteer not found");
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
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading volunteer details...</p>
      </div>
    );
  }

  if (error || !volunteer) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        <p className="text-red-500 mb-4">{error}</p>
        <Link to="/" className="text-blue-600 underline">
          Back to Home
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
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-lime-600 p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            {volunteer.name}
          </h1>
          <p className="text-blue-100 mt-1">
            {volunteer.role} • {volunteer.year}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 grid md:grid-cols-2 gap-6">
          {/* Certificate Preview */}
          <div className="flex flex-col">
            <h2 className="font-semibold text-gray-700 mb-3">
              Certificate Preview
            </h2>

            {volunteer.certificate_image ? (
              <img
                src={volunteer.certificate_image}
                alt="Certificate"
                className="rounded-lg border shadow-sm object-contain"
              />
            ) : (
              <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg text-gray-400">
                No certificate image
              </div>
            )}

            {volunteer.certificate_image && (
              <button
                onClick={handleDownload}
                className="mt-4 inline-flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition"
              >
                ⬇ Download Sertifikat
              </button>
            )}
          </div>

          {/* Volunteer Info */}
          <div>
            <h2 className="font-semibold text-gray-700 mb-3">
              Volunteer Information
            </h2>

            <div className="space-y-4 text-gray-700">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{volunteer.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-medium">{volunteer.role}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Year</p>
                <p className="font-medium">{volunteer.year}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description</p>
                <p className="leading-relaxed">
                  {volunteer.description || "-"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-4 text-center">
          <Link to="/" className="text-blue-600 hover:underline text-sm">
            ← Kembali Ke Halaman Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
