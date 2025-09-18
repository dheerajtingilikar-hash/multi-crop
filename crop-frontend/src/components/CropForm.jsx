export default function CropForm() {
  return (
    <section id="form" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-6">Predict Your Best Crop</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <input type="number" placeholder="NITROGEN" className="p-3 border rounded" />
        <input type="number" placeholder="PHOSPHORUS" className="p-3 border rounded" />
        <input type="number" placeholder="POTASSIUM" className="p-3 border rounded" />
        <input type="number" placeholder="PH" className="p-3 border rounded" />
        <input type="number" placeholder="RAINFALL" className="p-3 border rounded" />
        <button
          type="submit"
          className="col-span-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Predict 🚜
        </button>
      </form>
    </section>
  );
}
