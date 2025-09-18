export default function TestAOS() {
  return (
    <div>
      <div
        style={{ height: "100vh" }}
        data-aos="fade-up"
        className="flex items-center justify-center bg-green-400"
      >
        <h1 className="text-4xl text-white">Test 1 - fade-up</h1>
      </div>

      <div
        style={{ height: "100vh" }}
        data-aos="flip-left"
        className="flex items-center justify-center bg-blue-500"
      >
        <h1 className="text-4xl text-white">Test 2 - flip-left</h1>
      </div>
    </div>
  );
}
