"use client";

import { useState } from "react";

export default function SchemeResults({
  schemes: eligibleSchemes,
  userProfile,
}: any) {
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const filteredSchemes =
    filter === "all"
      ? eligibleSchemes
      : eligibleSchemes.filter((s: any) => s.sector === filter);

  const governmentSchemes = eligibleSchemes.filter(
    (s: any) => s.sector === "Government"
  ).length;
  const privateSchemes = eligibleSchemes.filter(
    (s: any) => s.sector === "Private"
  ).length;

  return (
    <div className="space-y-6">
      {/* User Profile Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Your Profile
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Age</p>
            <p className="font-semibold text-gray-800">{userProfile.age}</p>
          </div>
          <div>
            <p className="text-gray-600">Income</p>
            <p className="font-semibold text-gray-800">
              ₹{userProfile.income.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Occupation</p>
            <p className="font-semibold text-gray-800">
              {userProfile.occupation}
            </p>
          </div>
          <div>
            <p className="text-gray-600">Category</p>
            <p className="font-semibold text-gray-800">{userProfile.category}</p>
          </div>
          <div>
            <p className="text-gray-600">State</p>
            <p className="font-semibold text-gray-800">{userProfile.state}</p>
          </div>
          <div>
            <p className="text-gray-600">Gender</p>
            <p className="font-semibold text-gray-800">{userProfile.gender}</p>
          </div>
          <div>
            <p className="text-gray-600">Disability</p>
            <p className="font-semibold text-gray-800">
              {userProfile.disability ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600 text-sm">Total Schemes</p>
          <p className="text-3xl font-bold text-blue-600">
            {eligibleSchemes.length}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600 text-sm">Government Schemes</p>
          <p className="text-3xl font-bold text-green-600">
            {governmentSchemes}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-gray-600 text-sm">Private Schemes</p>
          <p className="text-3xl font-bold text-orange-600">
            {privateSchemes}
          </p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setFilter("all")}
          className={`px-6 py-2 rounded-lg font-medium transition ${filter === "all"
            ? "bg-blue-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          All Schemes
        </button>
        <button
          onClick={() => setFilter("Government")}
          className={`px-6 py-2 rounded-lg font-medium transition ${filter === "Government"
            ? "bg-green-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          Government
        </button>
        <button
          onClick={() => setFilter("Private")}
          className={`px-6 py-2 rounded-lg font-medium transition ${filter === "Private"
            ? "bg-orange-600 text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          Private
        </button>
      </div>

      {/* Schemes List */}
      {filteredSchemes.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <p className="text-gray-700">
            No schemes found matching your criteria. Try adjusting your profile.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSchemes.map((scheme: any) => (
            <div
              key={scheme.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === scheme.id ? null : scheme.id)
                }
                className="w-full text-left p-6 hover:bg-gray-50 transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {scheme.name}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${scheme.sector === "Government"
                          ? "bg-green-100 text-green-800"
                          : "bg-orange-100 text-orange-800"
                          }`}
                      >
                        {scheme.sector}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-2">{scheme.description}</p>
                  </div>
                  <div className="ml-4 text-blue-600">
                    {expandedId === scheme.id ? "▼" : "▶"}
                  </div>
                </div>
              </button>

              {expandedId === scheme.id && (
                <div className="border-t border-gray-200 bg-gray-50 p-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Benefits:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {scheme.benefits.map((benefit: any, idx: any) => (
                        <li key={idx}>{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Why you&apos;re eligible:
                    </h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {scheme.eligibility.minAge && (
                        <li>✓ Age requirement met</li>
                      )}
                      {scheme.eligibility.maxIncome && (
                        <li>✓ Income requirement met</li>
                      )}
                      {scheme.eligibility.occupations && (
                        <li>✓ Your occupation qualifies</li>
                      )}
                      {scheme.eligibility.categories && (
                        <li>✓ Your category qualifies</li>
                      )}
                      {scheme.eligibility.genders && (
                        <li>✓ Your gender qualifies</li>
                      )}
                      {scheme.eligibility.disabilities && (
                        <li>✓ Disability benefits qualify</li>
                      )}
                    </ul>
                  </div>

                  {scheme.applicationUrl && (
                    <a
                      href={scheme.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Apply Now
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
