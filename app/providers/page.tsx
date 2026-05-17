import Link from 'next/link';

export default function ProvidersPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20 text-center">
      <div className="inline-block bg-purple-50 text-purple-600 font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
        FOR HEALTHCARE NETWORKS
      </div>
      <h1 className="text-5xl font-bold text-slate-900 mb-6 max-w-3xl mx-auto leading-tight">
        Bring Adaptive Speech Therapy to Your Clinic
      </h1>
      <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
        Waabi Core integrates directly with your existing EHR systems. Equip your speech-language pathologists with real-time AI analytics.
      </p>
      
      <div className="flex justify-center gap-4 mb-20">
        <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-colors">
          Schedule a Demo
        </button>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-full font-medium transition-colors">
          View Enterprise Pricing
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold mb-6">1</div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">HIPAA Compliant</h3>
          <p className="text-slate-600">All audio streams are processed securely. No voice data is stored permanently without patient consent.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-xl font-bold mb-6">2</div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Automated Ledger</h3>
          <p className="text-slate-600">Waabi automatically logs phoneme struggles and accuracy scores directly into your patient database.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl font-bold mb-6">3</div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Remote Care</h3>
          <p className="text-slate-600">Patients can practice their target words at home while clinicians monitor their progress asynchronously.</p>
        </div>
      </div>
    </main>
  );
}