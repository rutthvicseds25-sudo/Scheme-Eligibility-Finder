"use client";

import { useState } from "react";
import SchemeForm from "@/components/SchemeForm";
import SchemeResults from "@/components/SchemeResults";
import { findEligibleSchemes } from "@/lib/schemeMatchingEngine";

export default function Home() {
  const [userProfile, setUserProfile] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (profile: any) => {
    setUserProfile(profile);
    setSubmitted(true);
  };

  const handleNewSearch = () => {
    setUserProfile(null);
    setSubmitted(false);
  };

  const eligibleSchemes = userProfile ? findEligibleSchemes(userProfile) : [];

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      {!submitted ? (
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Find Your Eligible Schemes
          </h2>
          <p className="text-gray-600 mb-8">
            Fill in your details below to discover government and private sector
            schemes you&apos;re eligible for.
          </p>
          <SchemeForm onSubmit={handleFormSubmit} />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Your Results</h2>
              <p className="text-gray-600 mt-2">
                Found {eligibleSchemes.length} eligible schemes for you.
              </p>
            </div>
            <button
              onClick={handleNewSearch}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              ↻ New Search
            </button>
          </div>

          {userProfile && (
            <SchemeResults
              schemes={eligibleSchemes}
              userProfile={userProfile}
            />
          )}
        </div>
      )}
    </main>
  );
}
