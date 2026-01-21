import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        className="min-h-screen flex items-center justify-center px-6"
        style={{
          backgroundColor: "#ffffff",
          backgroundImage: "url('/education-bg.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "300px",
        }}
      >
        {/* Hero Card */}
        <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl border border-gray-200 p-14 text-center">
          
          {/* Badge */}
          <div className="inline-block mb-6 px-4 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
            🚀 AI-Powered Personalized Education
          </div>

          {/* Title */}
          <h1 className="text-5xl font-extrabold text-black tracking-tight leading-tight">
            SmartStudy Planner AI
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto">
            A next-generation learning assistant that creates personalized study
            plans, adaptive quizzes, and performance insights using AI.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/planner"
              className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md transition"
            >
              📚 Create Study Plan
            </a>

            <a
              href="/quiz"
              className="px-8 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-black font-semibold transition"
            >
              🧠 Take a Quiz
            </a>
          </div>

          {/* Features */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-semibold text-black mb-2">
                🎯 Personalized Plans
              </h3>
              <p className="text-sm text-gray-700">
                AI creates day-wise study schedules based on your subjects,
                timeline, and weak areas.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-semibold text-black mb-2">
                🧩 Adaptive Quizzes
              </h3>
              <p className="text-sm text-gray-700">
                Test your understanding with interactive MCQs that adapt to your
                skill level.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
              <h3 className="font-semibold text-black mb-2">
                📊 Smart Insights
              </h3>
              <p className="text-sm text-gray-700">
                Visualize progress, identify weak topics, and improve learning
                efficiency.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
