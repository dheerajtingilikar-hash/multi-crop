import React from "react";
import { Sprout, BookOpen, FlaskConical, Building } from "lucide-react";

const applications = [
  {
    icon: <Sprout className="w-10 h-10 text-green-500" />,
    title: "For Farmers",
    desc: "Get accurate crop recommendations to increase yield and reduce risks."
  },
  {
    icon: <BookOpen className="w-10 h-10 text-blue-500" />,
    title: "For Students",
    desc: "Learn how AI and agriculture work together in real-world applications."
  },
  {
    icon: <FlaskConical className="w-10 h-10 text-purple-500" />,
    title: "For Researchers",
    desc: "Analyze datasets and improve agricultural models for future innovation."
  },
  {
    icon: <Building className="w-10 h-10 text-teal-500" />,
    title: "For Governments",
    desc: "Plan policies based on real-time insights into soil and climate data."
  },
];

export default function Applications() {
  return (
    <section id="applications" className="py-20 bg-gray-50 text-center px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        🌍 Applications of Smart Crop Predictor
      </h2>
      <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
        Our system benefits different communities by providing actionable insights for better farming and research.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {applications.map((app, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="flex justify-center mb-4">{app.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800">{app.title}</h3>
            <p className="mt-2 text-gray-600">{app.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
