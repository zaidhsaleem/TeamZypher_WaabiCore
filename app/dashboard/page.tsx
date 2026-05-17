'use client';
import { useState } from 'react';
import { Search, Users, Activity, TrendingUp, Calendar, FileText, ChevronRight, Stethoscope } from 'lucide-react';

// --- SIMULATED DATABASE ---
const MOCK_PATIENTS = [
  {
    id: 1,
    name: "Michael Chen",
    diagnosis: "Broca's Aphasia (Post-Stroke)",
    status: "Active",
    lastSession: "Today, 09:45 AM",
    avgAccuracy: 78,
    targetWords: ["water", "family", "hello", "apple"],
    history: [65, 68, 72, 70, 75, 78, 82],
    notes: "Showing strong improvement on plosives. Still struggles with multi-syllable transitions."
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    diagnosis: "Aphasia (TBI)",
    status: "Active",
    lastSession: "Yesterday, 14:20 PM",
    avgAccuracy: 92,
    targetWords: ["yes", "no", "help", "pain"],
    history: [80, 85, 88, 85, 90, 92, 94],
    notes: "Excellent pacing. Ready to advance to full phrase reconstruction next week."
  },
  {
    id: 3,
    name: "David Ross",
    diagnosis: "Primary Progressive Aphasia",
    status: "Review",
    lastSession: "May 14, 2026",
    avgAccuracy: 54,
    targetWords: ["eat", "sleep", "bathroom"],
    history: [60, 58, 55, 56, 52, 50, 54],
    notes: "Slight regression noted. Recommending shorter, more frequent Waabi sessions to reduce cognitive load."
  }
];

export default function ClinicianDashboard() {
  const [selectedPatient, setSelectedPatient] = useState(MOCK_PATIENTS[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = MOCK_PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col items-center py-8">
      
      {/* Top Navigation Bar */}
      <nav className="w-full max-w-[1400px] flex justify-between items-center px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md shadow-blue-200">
            <Stethoscope size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">Waabi<span className="text-blue-600">Provider</span></h1>
            <p className="text-xs font-bold tracking-widest text-slate-400 uppercase">Clinical Overview</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm w-64 transition-all"
            />
          </div>
          <div className="h-10 w-10 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full border-2 border-white shadow-md cursor-pointer"></div>
        </div>
      </nav>

      {/* Main Grid */}
      <main className="w-full max-w-[1400px] grid grid-cols-12 gap-8 px-6">
        
        {/* Left Column: Patient List */}
        <div className="col-span-5 flex flex-col gap-6">
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-2xl text-blue-600"><Users size={20}/></div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Total Caseload</p>
                <p className="text-2xl font-bold text-slate-800">24</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="bg-purple-50 p-3 rounded-2xl text-purple-600"><Activity size={20}/></div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Avg Accuracy</p>
                <p className="text-2xl font-bold text-slate-800">76%</p>
              </div>
            </div>
          </div>

          {/* Roster Table */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex-1">
            <div className="p-5 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
              <h2 className="font-bold text-slate-800">Patient Roster</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {filteredPatients.map(patient => (
                <div 
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className={`p-5 cursor-pointer transition-all hover:bg-blue-50 group flex items-center justify-between ${selectedPatient.id === patient.id ? 'bg-blue-50/80 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'}`}
                >
                  <div>
                    <h3 className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{patient.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Calendar size={12}/> {patient.lastSession}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${patient.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {patient.status}
                    </span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-500 transition-colors"/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Deep Dive Panel */}
        <div className="col-span-7 flex flex-col gap-6">
          
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <TrendingUp size={120} className="text-blue-500" />
            </div>

            <div className="mb-8 relative z-10">
              <h2 className="text-3xl font-black text-slate-900 mb-2">{selectedPatient.name}</h2>
              <p className="text-blue-600 font-semibold">{selectedPatient.diagnosis}</p>
            </div>

            {/* Target Words Tags */}
            <div className="mb-10 relative z-10">
              <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-3 flex items-center gap-2"><FileText size={14}/> Active Target Lexicon</h3>
              <div className="flex flex-wrap gap-2">
                {selectedPatient.targetWords.map(word => (
                  <span key={word} className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-medium text-sm border border-slate-200">
                    "{word}"
                  </span>
                ))}
              </div>
            </div>

            {/* Simulated Bar Chart (Pure CSS) */}
            <div className="mb-10 relative z-10">
              <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-6 flex items-center gap-2"><TrendingUp size={14}/> Phoneme Accuracy Trend (Last 7 Sessions)</h3>
              <div className="h-48 w-full flex items-end gap-2 justify-between px-2">
                {selectedPatient.history.map((score, idx) => (
                  <div key={idx} className="w-full flex flex-col items-center gap-2 group">
                    <span className="text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">{score}%</span>
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 group-hover:bg-blue-400 ${score > 75 ? 'bg-blue-600' : score > 60 ? 'bg-blue-300' : 'bg-slate-300'}`}
                      style={{ height: `${score}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="w-full border-t border-slate-200 mt-2"></div>
            </div>

            {/* Clinical Notes */}
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 relative z-10">
               <h3 className="text-xs font-bold tracking-widest text-blue-400 uppercase mb-2">Latest Clinical Notes</h3>
               <p className="text-blue-900 leading-relaxed">
                 {selectedPatient.notes}
               </p>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}