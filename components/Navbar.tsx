import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">W</div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">Waabi Core</span>
        </Link>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <Link href="/about" className="hover:text-blue-600 transition-colors">How it Works</Link>
          <Link href="/clinician" className="hover:text-blue-600 transition-colors">Clinician Portal</Link>
          <Link href="/providers" className="hover:text-blue-600 transition-colors">For Providers</Link>
        </div>

        <Link href="/session" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors">
          Start Therapy
        </Link>
      </div>
    </nav>
  );
}