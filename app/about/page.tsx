export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-slate-900 mb-8">How Waabi Core Works</h1>
      
      <div className="space-y-12">
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">1. The Problem</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Standard STT models and voice assistants are broken for aphasia patients because they register natural word-finding hesitations (agrammatism) as the end of a sentence, abruptly cutting the patient off.
          </p>
        </section>

        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">2. The Extended Ear</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Waabi solves this using an extended-latency audio stream. We force a 5-second endpointing latency, allowing the patient the time they need to complete their thought without the system giving up on them.
          </p>
        </section>

        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-blue-600 mb-4">3. The Dual-Agent Pipeline</h2>
          <p className="text-slate-600 leading-relaxed text-lg">
            Once captured, the fragmented text is sent to the Nasiko Gateway. A repair agent instantly smooths the tokens into the intended phrase, while a secondary Gemini agent scores the attempt clinically for therapist review.
          </p>
        </section>
      </div>
    </main>
  );
}