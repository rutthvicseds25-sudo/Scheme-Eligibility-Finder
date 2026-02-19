"use client";

import { useState, useEffect } from "react";

interface SchemeResultsProps {
  schemes: any[];
  userProfile: {
    age: number;
    income: number;
    state: string;
    occupation: string;
    gender: string;
    category: string;
    disability: boolean;
  };
  searchTerm?: string;
  sortBy?: string;
  favoriteOnly?: boolean;
  onAddToTracker?: (schemeId: string, schemeName: string) => void;
}

export default function SchemeResults({
  schemes: eligibleSchemes,
  userProfile,
  searchTerm = "",
  sortBy = "name",
  favoriteOnly = false,
  onAddToTracker,
}: SchemeResultsProps) {
  const [filter, setFilter] = useState<"all" | "Government" | "Private">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("schemeFavorites");
    if (saved) {
      setFavorites(new Set(JSON.parse(saved)));
    }
  }, []);

  // Search and filter logic
  let filtered = eligibleSchemes
    .filter((s) => filter === "all" || s.sector === filter)
    .filter((s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.tags && s.tags.some((t: any) => t.toLowerCase().includes(searchTerm.toLowerCase())))
    );

  if (favoriteOnly) {
    filtered = filtered.filter((s) => favorites.has(s.id));
  }

  // Sorting
  const filteredSchemes = [...filtered].sort((a, b) => {
    if (sortBy === "sector") {
      return a.sector.localeCompare(b.sector);
    }
    return a.name.localeCompare(b.name);
  });

  const governmentSchemes = eligibleSchemes.filter(
    (s) => s.sector === "Government"
  ).length;
  const privateSchemes = eligibleSchemes.filter(
    (s) => s.sector === "Private"
  ).length;

  const toggleFavorite = (schemeId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(schemeId)) {
      newFavorites.delete(schemeId);
    } else {
      newFavorites.add(schemeId);
    }
    setFavorites(newFavorites);
    localStorage.setItem("schemeFavorites", JSON.stringify(Array.from(newFavorites)));
  };

  const getEligibilityReasons = (scheme: any): string[] => {
    const reasons: string[] = [];

    if (!scheme.eligibility.minAge || userProfile.age >= scheme.eligibility.minAge) {
      if (scheme.eligibility.minAge)
        reasons.push(`✓ Age requirement met (${scheme.eligibility.minAge}+)`);
    }

    if (
      !scheme.eligibility.maxAge ||
      userProfile.age <= scheme.eligibility.maxAge
    ) {
      if (scheme.eligibility.maxAge)
        reasons.push(`✓ Age limit ok (max ${scheme.eligibility.maxAge})`);
    }

    if (
      !scheme.eligibility.maxIncome ||
      userProfile.income <= scheme.eligibility.maxIncome
    ) {
      if (scheme.eligibility.maxIncome)
        reasons.push(
          `✓ Income limit met (max ₹${scheme.eligibility.maxIncome.toLocaleString()})`
        );
    }

    if (
      scheme.eligibility.occupations &&
      scheme.eligibility.occupations.includes(userProfile.occupation)
    ) {
      reasons.push(`✓ Your occupation qualifies`);
    }

    if (
      scheme.eligibility.categories &&
      scheme.eligibility.categories.includes(userProfile.category)
    ) {
      reasons.push(`✓ Your category qualifies`);
    }

    if (
      scheme.eligibility.genders &&
      scheme.eligibility.genders.includes(userProfile.gender)
    ) {
      reasons.push(`✓ Your gender qualifies`);
    }

    if (
      scheme.eligibility.disabilities &&
      userProfile.disability
    ) {
      reasons.push(`✓ Disability benefits apply`);
    }

    if (
      scheme.eligibility.states &&
      scheme.eligibility.states.includes(userProfile.state)
    ) {
      reasons.push(`✓ Available in your state`);
    }

    return reasons.length > 0
      ? reasons
      : ["✓ Meets general eligibility criteria"];
  };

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
      <div className="flex gap-3 flex-wrap">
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
            {searchTerm
              ? "No schemes found matching your search."
              : favoriteOnly
                ? "No favorite schemes yet."
                : "No schemes found matching your criteria."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSchemes.map((scheme) => (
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
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(scheme.id);
                        }}
                        className="text-2xl transition hover:scale-110"
                      >
                        {favorites.has(scheme.id) ? "❤️" : "🤍"}
                      </button>
                    </div>
                    <p className="text-gray-600 mt-2">{scheme.description}</p>
                    {scheme.benefitAmount && (
                      <p className="text-sm text-green-600 font-semibold mt-1">
                        💰 {scheme.benefitAmount}
                      </p>
                    )}
                  </div>
                  <div className="ml-4 text-blue-600">
                    {expandedId === scheme.id ? "▼" : "▶"}
                  </div>
                </div>
              </button>

              {expandedId === scheme.id && (
                <div className="border-t border-gray-200 bg-gray-50 p-6 space-y-4">
                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      💡 Benefits:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {scheme.benefits.map((benefit: any, idx: any) => (
                        <li key={idx}>{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Why you qualify */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      ✅ Why you qualify:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      {getEligibilityReasons(scheme).map((reason, idx) => (
                        <li key={idx}>{reason}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {scheme.processingTime && (
                      <div>
                        <p className="text-gray-600">⏱️ Processing Time</p>
                        <p className="font-semibold text-gray-800">
                          {scheme.processingTime}
                        </p>
                      </div>
                    )}
                    {scheme.applicationDeadline && (
                      <div>
                        <p className="text-gray-600">📅 Deadline</p>
                        <p className="font-semibold text-gray-800">
                          {scheme.applicationDeadline}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Required Documents */}
                  {scheme.requiredDocuments && scheme.requiredDocuments.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">
                        📄 Required Documents:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                        {scheme.requiredDocuments.map((doc: any, idx: any) => (
                          <li key={idx}>{doc}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t">
                    {scheme.applicationUrl && (
                      <a
                        href={scheme.applicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium text-center"
                      >
                        Apply Now 🔗
                      </a>
                    )}
                    {onAddToTracker && (
                      <button
                        onClick={() => onAddToTracker(scheme.id, scheme.name)}
                        className="flex-1 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition font-medium"
                      >
                        Track Application 📋
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
