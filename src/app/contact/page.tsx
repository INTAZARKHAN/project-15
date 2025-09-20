export default function Contact() {
  return (
    <section className="max-w-xl mx-auto text-center mt-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Us</h1>
      <p className="text-gray-700 mb-6">
        Agar aapko ye shining project pasand aaya ho to contact karen 😊
      </p>
      <form className="space-y-4 bg-white p-6 rounded-lg shadow-md">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={4}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 shadow-md"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
