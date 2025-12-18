import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Message Sent!");
    }, 1500);
  };

  return (
    <div className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center mb-12 animate-fadeUp">
        Contact
      </h2>

      <form
        onSubmit={submit}
        className="max-w-lg mx-auto space-y-4 animate-fadeUp"
      >
        <input className="input" placeholder="Name" required />
        <input className="input      ms-5" placeholder="Email" type="email" required />
        <textarea className="input" rows="4" placeholder="Message" required />

        <button
          disabled={loading}
          className="bg-sky-400 text-black w-full py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}
