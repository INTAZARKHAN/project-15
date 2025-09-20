export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-10 mt-10">
      {/* Left Side Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-5xl font-extrabold mb-6 text-blue-700 drop-shadow-md">
          Welcome to My Shining Website ✨
        </h1>
        <p className="text-lg text-gray-700 mb-4">
          Ye website Next.js 15, TypeScript aur Tailwind CSS se bani hai.
        </p>
        <p className="text-md text-gray-600">
          Left side par text aur right side par ek shining image lagayi gayi hai.
        </p>
      </div>

      {/* Right Side Image */}
      <div className="md:w-1/3">
        <img
          src="/khan.jpg"
          alt="khan"
          className="rounded-2xl shadow-2xl w-full object-cover border-4 border-blue-300"
        />
      </div>
    </section>
  );
}
