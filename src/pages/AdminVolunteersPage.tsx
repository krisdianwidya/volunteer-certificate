import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import type { Volunteer, Event } from "../types";

const AdminVolunteersPage: React.FC = () => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | null>(
    null,
  );
  const [certificateFile, setCertificateFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    event_id: "",
    description: "",
    certificate_image: "",
  });

  useEffect(() => {
    fetchVolunteers();
    fetchEvents();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const { data, error } = await supabase
        .from("volunteers")
        .select("*, events(name)")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setVolunteers(data || []);
    } catch (error) {
      toast.error("Gagal mengambil data volunteer");
      console.error(error);
    }
  };

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("name");

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      toast.error("Gagal mengambil data acara");
      console.error(error);
    }
  };

  // ============================
  // Upload image to Supabase
  // ============================
  const uploadCertificateImage = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2)}.${fileExt}`;

    const filePath = `certificates/${fileName}`;

    const { error } = await supabase.storage
      .from("certif-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("certif-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const toastId = toast.loading(
      editingVolunteer
        ? "Memperbarui volunteer..."
        : "Menambahkan volunteer...",
    );

    try {
      let certificateImageUrl = formData.certificate_image;

      if (certificateFile) {
        certificateImageUrl = await uploadCertificateImage(certificateFile);
      }

      const payload = {
        ...formData,
        certificate_image: certificateImageUrl,
      };

      if (editingVolunteer) {
        const { error } = await supabase
          .from("volunteers")
          .update(payload)
          .eq("id", editingVolunteer.id);

        if (error) throw error;
        toast.success("Volunteer berhasil diperbarui", { id: toastId });
      } else {
        const { error } = await supabase.from("volunteers").insert([payload]);

        if (error) throw error;
        toast.success("Volunteer berhasil ditambahkan", { id: toastId });
      }

      setIsModalOpen(false);
      setEditingVolunteer(null);
      setCertificateFile(null);
      setFormData({
        name: "",
        event_id: "",
        description: "",
        certificate_image: "",
      });

      fetchVolunteers();
    } catch (error) {
      toast.error("Gagal menyimpan volunteer", { id: toastId });
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus volunteer ini?")) return;

    const toastId = toast.loading("Menghapus volunteer...");

    try {
      const { error } = await supabase.from("volunteers").delete().eq("id", id);

      if (error) throw error;
      toast.success("Volunteer berhasil dihapus", { id: toastId });
      fetchVolunteers();
    } catch (error) {
      toast.error("Gagal menghapus volunteer", { id: toastId });
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 md:px-6">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <Link
            to="/admin/dashboard"
            className="mr-4 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Kelola Volunteer
          </h1>
        </div>
        <button
          onClick={() => {
            setEditingVolunteer(null);
            setCertificateFile(null);
            setFormData({
              name: "",
              event_id: "",
              description: "",
              certificate_image: "",
            });
            setIsModalOpen(true);
          }}
          className="primary-button"
        >
          <Plus size={18} className="mr-2" />
          Tambah Volunteer
        </button>
      </div>

      <div className="surface-card overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nama
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Acara
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Tindakan
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {volunteers.map((volunteer) => (
              <tr key={volunteer.id}>
                <td className="px-6 py-4">{volunteer.name}</td>
                <td className="px-6 py-4">
                  {events.find((e) => e.id === volunteer.event_id)?.name}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => {
                      setEditingVolunteer(volunteer);
                      setCertificateFile(null);
                      setFormData(volunteer);
                      setIsModalOpen(true);
                    }}
                    className="text-emerald-600 mr-4"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(volunteer.id)}
                    className="text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="surface-card mx-4 max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">
              {editingVolunteer ? "Ubah Volunteer" : "Tambah Volunteer Baru"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Nama"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="form-input"
                required
              />

              <select
                value={formData.event_id}
                onChange={(e) =>
                  setFormData({ ...formData, event_id: e.target.value })
                }
                className="form-input"
                required
              >
                <option value="">Pilih acara</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Deskripsi"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="form-input"
                rows={3}
                required
              />

              <input
                type="file"
                accept="image/png, image/jpeg"
                onChange={(e) =>
                  e.target.files && setCertificateFile(e.target.files[0])
                }
                className="w-full"
                required={!editingVolunteer}
              />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="secondary-button"
                >
                  Batal
                </button>
                <button type="submit" className="primary-button">
                  {editingVolunteer ? "Perbarui" : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVolunteersPage;
