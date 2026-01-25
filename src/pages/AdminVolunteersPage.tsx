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
    null
  );
  const [certificateFile, setCertificateFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    event_id: "",
    year: new Date().getFullYear(),
    role: "",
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
      toast.error("Failed to fetch volunteers");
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
      toast.error("Failed to fetch events");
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
      editingVolunteer ? "Updating volunteer..." : "Creating volunteer..."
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
        toast.success("Volunteer updated successfully", { id: toastId });
      } else {
        const { error } = await supabase.from("volunteers").insert([payload]);

        if (error) throw error;
        toast.success("Volunteer created successfully", { id: toastId });
      }

      setIsModalOpen(false);
      setEditingVolunteer(null);
      setCertificateFile(null);
      setFormData({
        name: "",
        event_id: "",
        year: new Date().getFullYear(),
        role: "",
        description: "",
        certificate_image: "",
      });

      fetchVolunteers();
    } catch (error) {
      toast.error("Failed to save volunteer", { id: toastId });
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this volunteer?")) return;

    const toastId = toast.loading("Deleting volunteer...");

    try {
      const { error } = await supabase.from("volunteers").delete().eq("id", id);

      if (error) throw error;
      toast.success("Volunteer deleted successfully", { id: toastId });
      fetchVolunteers();
    } catch (error) {
      toast.error("Failed to delete volunteer", { id: toastId });
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center">
          <Link
            to="/admin/dashboard"
            className="mr-4 text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Manage Volunteers
          </h1>
        </div>
        <button
          onClick={() => {
            setEditingVolunteer(null);
            setCertificateFile(null);
            setFormData({
              name: "",
              event_id: "",
              year: new Date().getFullYear(),
              role: "",
              description: "",
              certificate_image: "",
            });
            setIsModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          <Plus size={18} className="mr-2" />
          Add Volunteer
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Event
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Year
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Role
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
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
                <td className="px-6 py-4">{volunteer.year}</td>
                <td className="px-6 py-4">{volunteer.role}</td>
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
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6">
              {editingVolunteer ? "Edit Volunteer" : "Add New Volunteer"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-md border p-2"
                required
              />

              <select
                value={formData.event_id}
                onChange={(e) =>
                  setFormData({ ...formData, event_id: e.target.value })
                }
                className="w-full rounded-md border p-2"
                required
              >
                <option value="">Select event</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                value={formData.year}
                onChange={(e) =>
                  setFormData({ ...formData, year: Number(e.target.value) })
                }
                className="w-full rounded-md border p-2"
                required
              />

              <input
                type="text"
                placeholder="Role"
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full rounded-md border p-2"
                required
              />

              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full rounded-md border p-2"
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
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-md"
                >
                  {editingVolunteer ? "Update" : "Create"}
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
