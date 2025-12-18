export default function Projects() {
  return (
    <div className="py-20 px-6 bg-slate-900">
      <h2 className="text-3xl font-bold text-center mb-12 animate-fadeUp">
        Projects
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-slate-800 h-40 rounded-xl flex items-center justify-center
            hover:scale-105 transition animate-fadeUp"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            Project {i}
          </div>
        ))}
      </div>
    </div>
  );
}
