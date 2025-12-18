const services = [
  { title: "Web Development", desc: "Fast and scalable apps." },
  { title: "UI/UX Design", desc: "Clean and modern interfaces." },
  { title: "Consulting", desc: "Technical expertise & guidance." },
];

export default function Services() {
  return (
    <div className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12 animate-fadeUp">
        Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-slate-800 p-6 rounded-xl hover:-translate-y-2 hover:shadow-xl transition animate-fadeUp"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="text-sky-400 text-3xl mb-4">⚙</div>
            <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
