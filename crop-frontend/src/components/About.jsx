export default function About() {
  return (
    <section id="about" className="py-20 text-center bg-gray-50">
      <h2 className="text-3xl font-bold mb-4">How It Works</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">
        Our AI model analyzes soil nutrients, pH, and rainfall to recommend the
        best crop for maximum yield and sustainability.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-white rounded-lg shadow">🌐 AI Powered</div>
        <div className="p-6 bg-white rounded-lg shadow">⚡ Fast Predictions</div>
        <div className="p-6 bg-white rounded-lg shadow">👨‍🌾 Farmer Friendly</div>
      </div>
    </section>
  );
}
