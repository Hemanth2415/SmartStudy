"use client";

import { useState } from "react";

type Question = {
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: "A" | "B" | "C" | "D";
};

export default function QuizPage() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("easy");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  /* ------------------ Generate Quiz ------------------ */
  async function generateQuiz() {
    setLoading(true);
    setQuestions([]);
    setSelectedAnswers({});
    setError("");
    setSaved(false);

    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, level }),
      });

      const data = await res.json();

      if (!data.questions) {
        throw new Error("Invalid quiz format");
      }

      setQuestions(data.questions);
    } catch (err) {
      setError("Failed to generate quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  /* ------------------ Select Answer ------------------ */
  function selectAnswer(qIndex: number, option: string) {
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: option,
    }));
  }

  /* ------------------ Score Calculation ------------------ */
  const totalQuestions = questions.length;
  const score = questions.reduce((count, q, index) => {
    return selectedAnswers[index] === q.correctAnswer
      ? count + 1
      : count;
  }, 0);

  const quizCompleted =
    totalQuestions > 0 &&
    Object.keys(selectedAnswers).length === totalQuestions;

  /* ------------------ Save Progress to MongoDB ------------------ */
  async function saveQuizResult() {
    setSaving(true);

    try {
      await fetch("/api/save-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          level,
          score,
          total: totalQuestions,
        }),
      });

      setSaved(true);
    } catch (error) {
      alert("Failed to save progress");
    } finally {
      setSaving(false);
    }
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
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-200 p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-black tracking-tight">
            Adaptive Quiz Generator
          </h1>
          <p className="text-gray-700 mt-2 text-sm">
            Test your understanding with AI-generated MCQs
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Topic
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Algebra, Trigonometry, Circuits"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Difficulty Level
            </label>
            <select
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <button
            onClick={generateQuiz}
            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition-colors"
          >
            🧠 Generate Quiz
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center mt-8">
            <p className="text-black font-medium">
              Generating quiz questions…
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Please wait a moment
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="mt-6 text-center text-red-600 font-medium">
            {error}
          </p>
        )}

        {/* Quiz Questions */}
        {!loading && questions.length > 0 && (
          <div className="mt-10 space-y-8">
            {questions.map((q, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-xl p-6"
              >
                <p className="font-semibold text-black mb-4">
                  {index + 1}. {q.question}
                </p>

                {Object.entries(q.options).map(([key, value]) => {
                  const selected = selectedAnswers[index];
                  const isCorrectOption = key === q.correctAnswer;

                  return (
                    <button
                      key={key}
                      onClick={() => selectAnswer(index, key)}
                      className={`w-full text-left px-4 py-2 rounded-lg border mb-2 transition
                        ${
                          selected
                            ? isCorrectOption
                              ? "border-green-600 bg-green-50"
                              : key === selected
                              ? "border-red-600 bg-red-50"
                              : "border-gray-300"
                            : "border-gray-300 hover:bg-gray-100"
                        }`}
                    >
                      <span className="font-medium text-black">
                        {key}.
                      </span>{" "}
                      <span className="text-black">{value}</span>
                    </button>
                  );
                })}

                {selectedAnswers[index] && (
                  <p className="mt-3 font-medium">
                    {selectedAnswers[index] === q.correctAnswer ? (
                      <span className="text-green-600">
                        ✅ Correct Answer
                      </span>
                    ) : (
                      <span className="text-red-600">
                        ❌ Wrong Answer — Correct Answer:{" "}
                        {q.correctAnswer}
                      </span>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Final Score & Save */}
        {quizCompleted && (
          <div className="mt-10 text-center">
            <p className="text-xl font-bold text-black">
              Your Score: {score} / {totalQuestions}
            </p>

            {!saved ? (
              <button
                onClick={saveQuizResult}
                disabled={saving}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md"
              >
                {saving ? "Saving..." : "💾 Save My Progress"}
              </button>
            ) : (
              <p className="mt-4 text-green-600 font-semibold">
                ✅ Progress saved successfully!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
