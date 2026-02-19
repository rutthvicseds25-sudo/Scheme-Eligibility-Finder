"use client";

import { useEffect, useState } from "react";

interface ApplicationStatus {
  schemeId: string;
  schemeName: string;
  status: "applied" | "approved" | "rejected" | "pending";
  appliedDate: string;
  notes: string;
}

interface ApplicationTrackerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplicationTracker({ isOpen, onClose }: ApplicationTrackerProps) {
  const [applications, setApplications] = useState<ApplicationStatus[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("schemeApplications");
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  const saveApplications = (apps: ApplicationStatus[]) => {
    setApplications(apps);
    localStorage.setItem("schemeApplications", JSON.stringify(apps));
  };



  const updateStatus = (schemeId: string, status: ApplicationStatus["status"]) => {
    const updated = applications.map((app) =>
      app.schemeId === schemeId ? { ...app, status } : app
    );
    saveApplications(updated);
  };

  const deleteApplication = (schemeId: string) => {
    saveApplications(applications.filter((a) => a.schemeId !== schemeId));
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800",
    applied: "bg-blue-100 text-blue-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-blue-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">📋 Application Tracker</h2>
          <button
            onClick={onClose}
            className="text-2xl font-bold hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p>No applications tracked yet. Start by applying to schemes!</p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {applications.map((app) => (
              <div
                key={app.schemeId}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-gray-800">{app.schemeName}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      statusColors[app.status]
                    }`}
                  >
                    {app.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-3">
                  Applied: {app.appliedDate}
                </p>

                <div className="flex gap-2 mb-3">
                  <select
                    value={app.status}
                    onChange={(e) =>
                      updateStatus(
                        app.schemeId,
                        e.target.value as ApplicationStatus["status"]
                      )
                    }
                    className="text-sm px-3 py-1 border border-gray-300 rounded"
                  >
                    <option value="pending">Pending</option>
                    <option value="applied">Applied</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <button
                    onClick={() => deleteApplication(app.schemeId)}
                    className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
