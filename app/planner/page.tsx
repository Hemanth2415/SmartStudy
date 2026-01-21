"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PlannerPage() {
  const router = useRouter();

  const [subjects, setSubjects] = useState("");
  const [examDate, setExamDate] = useState("");
  const [weakTopics, setWeakTopics] = useState("");
  const [hours, setHours] = useState("");

  function generatePlan() {
    router.push(
      `/plan?subjects=${encodeURIComponent(subjects)}&examDate=${encodeURIComponent(
        examDate
      )}&weakTopics=${encodeURIComponent(
        weakTopics
      )}&hours=${encodeURIComponent(hours)}`
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundColor: "#ffffff",
        backgroundImage: "url('/education.jpg')",
        backgroundRepeat: "repeat",
        backgroundSize: "300px",
      }}
    >
      {/* Main Card */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-200 p-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            SmartStudy AI
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Your AI-powered personalized study planner
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subjects
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Maths, Physics, Chemistry"
              value={subjects}
              onChange={(e) => setSubjects(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Exam Timeline
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="30 days"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weak Topics
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Algebra, Thermodynamics"
              value={weakTopics}
              onChange={(e) => setWeakTopics(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily Study Hours
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="4"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            onClick={generatePlan}
            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition-colors duration-200"
          >
            ✏️ Create My Study Plan
          </button>
        </div>
      </div>
    </div>
  );
}
