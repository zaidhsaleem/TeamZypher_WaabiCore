import { Activity, Users, TrendingUp, CheckCircle } from 'lucide-react';

export default function ClinicianDashboard() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Provider Dashboard</h1>
          <p className="text-slate-500">Welcome back, Dr. Sarah Jenkins. Here is your patient overview.</p>
        </div>
        <button className="bg-blue-50 text-blue-600 font-semibold px-4 py-2 rounded-lg">Download Reports</button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Patients', val: '24', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Sessions This Week', val: '142', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Avg Accuracy Score', val: '88%', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Improvement Rate', val: '+12%', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Patient List Mockup */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Recent Patient Sessions</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[
              { name: 'Michael R.', date: 'Today, 10:30 AM', target: 'Banana', accuracy: 92, status: 'Improving' },
              { name: 'Elena G.', date: 'Today, 09:15 AM', target: 'Hospital', accuracy: 78, status: 'Needs Review' },
              { name: 'David W.', date: 'Yesterday', target: 'Watermelon', accuracy: 85, status: 'Stable' },
            ].map((patient, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{patient.name}</h4>
                    <p className="text-sm text-slate-500">{patient.date} • Target: {patient.target}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Score</p>
                    <p className={`font-bold ${patient.accuracy > 80 ? 'text-emerald-600' : 'text-orange-600'}`}>{patient.accuracy}%</p>
                  </div>
                  <button className="text-blue-600 font-medium text-sm hover:underline">View Session Log</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}