import Link from 'next/link';

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Top Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <div className="inline-block bg-blue-50 text-blue-600 font-semibold px-4 py-1.5 rounded-full text-sm mb-6 w-max">
            #1 IN SPEECH RECONSTRUCTION
          </div>
          <h1 className="text-6xl font-bold text-slate-900 leading-tight mb-6 tracking-tight">
            Speak naturally,<br/>without fear.
          </h1>
          <p className="text-lg text-slate-500 mb-8 max-w-md leading-relaxed">
            Waabi Core uses an extended-latency audio stream and dual-LLM repair pipeline to reconstruct speech for Broca's Aphasia patients in real-time.
          </p>
          <Link href="/session" className="bg-blue-600 hover:bg-blue-700 text-white w-max px-8 py-4 rounded-full font-medium transition-colors shadow-lg shadow-blue-200">
            Patient Therapy Dashboard
          </Link>
        </div>

        <div className="h-[500px] rounded-3xl overflow-hidden shadow-sm border border-slate-100 relative bg-slate-100">
          {/* THIS USES YOUR UPLOADED IMAGE FROM THE PUBLIC FOLDER */}
          <img 
            src="/hero-image.png" 
            alt="Medical Platform" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100">
            <p className="font-bold text-slate-800">Trusted by Clinicians</p>
            <p className="text-sm text-slate-500">Over 500,000 patient sessions logged.</p>
          </div>
        </div>
      </div>

      {/* Bottom Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-4xl font-bold text-blue-600 mb-2">95%</h3>
          <p className="text-slate-600 font-medium">Reconstruction Accuracy</p>
        </div>
        {/* UPDATED: Try the Demo now goes to the Clinician page */}
        <div className="bg-slate-900 p-8 rounded-3xl shadow-sm text-white flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Clinician Demo</h3>
            <p className="text-slate-400 text-sm">See the therapist's analytics view.</p>
          </div>
          <Link href="/clinician" className="bg-white text-slate-900 w-12 h-12 rounded-full flex items-center justify-center font-bold hover:scale-105 transition-transform">→</Link>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-2">Powered by AI</h3>
          <p className="text-slate-600 text-sm">Dual-LLM architecture featuring Nasiko and Gemini for instant repair and scoring.</p>
        </div>
      </div>

    </main>
  );
}