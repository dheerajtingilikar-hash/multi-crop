export default function Test() {
  return (
    <div className="space-y-10">
      <div
        className="h-screen flex items-center justify-center bg-green-400"
        data-aos="fade-up"
      >
        <h1 className="text-5xl font-bold text-white">🌱 First Section</h1>
      </div>

      <div
        className="h-screen flex items-center justify-center bg-blue-400"
        data-aos="zoom-in"
      >
        <h1 className="text-5xl font-bold text-white">🚀 Second Section</h1>
      </div>

      <div
        className="h-screen flex items-center justify-center bg-purple-400"
        data-aos="flip-left"
      >
        <h1 className="text-5xl font-bold text-white">✨ Third Section</h1>
      </div>
    </div>
  );
}
