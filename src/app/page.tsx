// src/app/page.tsx
export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-red-600">Driving the Future</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Tesla is revolutionizing the automotive and energy industries with
        cutting-edge electric vehicles, solar solutions, and sustainable energy
        innovations.
      </p>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_Model_S_02_2013.jpg"
        alt="Tesla Car"
        className="mx-auto rounded-lg shadow-lg w-full max-w-3xl"
      />
    </section>
  );
}
