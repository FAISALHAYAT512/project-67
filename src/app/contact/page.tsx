// src/app/contact/page.tsx
export default function ContactPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-red-600">Contact Tesla</h2>
      <p className="text-gray-700">
        Want to know more about Tesla’s mission or explore collaboration
        opportunities? Reach out to us.
      </p>
      <form className="space-y-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded"
          rows={4}
        ></textarea>
        <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Send
        </button>
      </form>
    </div>
  );
}
