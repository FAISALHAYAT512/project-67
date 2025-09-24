// src/app/innovations/page.tsx
export default function InnovationsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-red-600">Tesla Innovations</h2>
      <p className="text-gray-700">
        Tesla continues to push the boundaries of technology with remarkable
        innovations shaping the future of sustainable energy and transportation.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Autopilot</h3>
          <p>Advanced self-driving technology making travel safer and smarter.</p>
        </div>
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Battery Tech</h3>
          <p>Long-lasting batteries powering cars, homes, and cities.</p>
        </div>
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Solar Roof</h3>
          <p>Innovative solar panels integrated seamlessly into rooftops.</p>
        </div>
      </div>
    </div>
  );
}
