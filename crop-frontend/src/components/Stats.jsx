export default function Stats() {
  return (
    <section id="stats" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-6">Our Impact</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="p-6 bg-green-100 rounded-lg shadow">🌍 50+ Regions Covered</div>
        <div className="p-6 bg-green-100 rounded-lg shadow">📊 10K+ Predictions</div>
        <div className="p-6 bg-green-100 rounded-lg shadow">💡 95% Accuracy</div>
      </div>
    </section>
  );
}
