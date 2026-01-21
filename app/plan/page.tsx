"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PlanPage() {
  const searchParams = useSearchParams();

  const subjects = searchParams.get("subjects");
  const examDate = searchParams.get("examDate");
  const weakTopics = searchParams.get("weakTopics");
  const hours = searchParams.get("hours");

  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlan() {
      try {
        const res = await fetch("/api/studyplan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subjects,
            examDate,
            weakTopics,
            hours,
          }),
        });

        const data = await res.json();
        setPlan(data.plan);
      } catch (error) {
        setPlan("Failed to generate study plan. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchPlan();
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundColor: "#ffffff",
        backgroundRepeat: "repeat",
        backgroundSize: "300px",
      }}
    >
      {/* Main Card */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-200 p-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-black tracking-tight">
            Your AI-Powered Study Plan
          </h1>
          <p className="text-gray-700 mt-2 text-sm">
            Personalized just for you
          </p>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-10">
            <p className="text-lg font-medium text-black">
              Generating your study plan…
            </p>
            <p className="text-sm text-gray-600 mt-2">
              This may take a few seconds
            </p>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
            <pre className="whitespace-pre-wrap text-sm text-black leading-relaxed font-sans">
              {plan}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
