"use client";

import { useState, useEffect } from "react";

interface AdminScheme {
  id: string;
  name: string;
  sector: "Government" | "Private";
  description: string;
  benefitAmount?: string;
  processingTime?: string;
  applicationDeadline?: string;
}

export default function AdminDashboard() {
  const [schemes, setSchemes] = useState<AdminScheme[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<AdminScheme>({
    id: "",
    name: "",
    sector: "Government",
    description: "",
    benefitAmount: "",
    processingTime: "",
    applicationDeadline: "",
  });

  useEffect(() => {
    // In a real app, this would fetch from a backend
    // For now, we'll just show the form
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setSchemes((prev) =>
        prev.map((s) => (s.id === editingId ? formData : s))
      );
      setEditingId(null);
    } else {
      setSchemes((prev) => [...prev, { ...formData, id: Date.now().toString() }]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      id: "",
      name: "",
      sector: "Government",
      description: "",
      benefitAmount: "",
      processingTime: "",
      applicationDeadline: "",
    });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setSchemes((prev) => prev.filter((s) => s.id !== id));
  };

  const handleEdit = (scheme: AdminScheme) => {
    setFormData(scheme);
    setEditingId(scheme.id);
    setShowForm(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">⚙️ Admin Dashboard</h1>
          <button
            onClick={() => {
              setEditingId(null);
              resetForm();
              setShowForm(!showForm);
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            {showForm ? "Cancel" : "+ Add Scheme"}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 p-6 rounded-lg mb-8 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Scheme Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <select
                name="sector"
                value={formData.sector}
                onChange={handleInputChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={3}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                name="benefitAmount"
                placeholder="Benefit Amount"
                value={formData.benefitAmount}
                onChange={handleInputChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="processingTime"
                placeholder="Processing Time"
                value={formData.processingTime}
                onChange={handleInputChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="applicationDeadline"
                placeholder="Application Deadline"
                value={formData.applicationDeadline}
                onChange={handleInputChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
            >
              {editingId ? "Update Scheme" : "Add Scheme"}
            </button>
          </form>
        )}

        {/* Schemes List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Schemes ({schemes.length})
          </h2>
          {schemes.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No schemes added yet.</p>
          ) : (
            schemes.map((scheme) => (
              <div
                key={scheme.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{scheme.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{scheme.description}</p>
                    <div className="flex gap-4 mt-2 text-sm text-gray-700">
                      {scheme.benefitAmount && (
                        <span>💰 {scheme.benefitAmount}</span>
                      )}
                      {scheme.processingTime && (
                        <span>⏱️ {scheme.processingTime}</span>
                      )}
                      {scheme.applicationDeadline && (
                        <span>📅 {scheme.applicationDeadline}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(scheme)}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(scheme.id)}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
