export default function Hero() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6">
      <div className="animate-fadeUp">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Build Modern Software
        </h1>

        <p className="max-w-xl mx-auto text-gray-400 mb-8">
          We create scalable digital solutions for startups and enterprises.
        </p>

        <a
          href="#contact"
          className="inline-block bg-sky-400 text-black px-8 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          Get Started
        </a>
      </div>
    </div>
  );
}
