import Link from 'next/link';
import { PlusCircle, PhoneCall } from 'lucide-react'; 

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Services */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-4 text-sm text-slate-600">
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Channel Your Doctor</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Ongoing Number</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Audio/Video Consultation</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Medicine to Your Doorstep</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Lab Reports at Your Fingertips</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Health Mart</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors font-semibold text-blue-600">Doc990</Link></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-4 text-sm text-slate-600">
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Partners</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-4 text-sm text-slate-600">
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-blue-600 transition-colors">Privacy Notice</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h3 className="font-bold text-slate-900 mb-6 text-sm uppercase tracking-wider">Follow Doc990</h3>
            <div className="flex gap-4 mb-8">
              
              {/* Facebook Raw SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              
              {/* Twitter Raw SVG */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-400 hover:border-blue-200 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              
              {/* Google Plus (Using standard Lucide PlusCircle) */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all">
                <PlusCircle size={18} />
              </a>
            </div>

            {/* Assistance Card */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-center gap-3 text-blue-600 font-semibold mb-2">
                <PhoneCall size={20} />
                <span>Agent Assistance</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">0117990990</p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">W</div>
            <span className="font-bold text-slate-800 tracking-tight">Waabi Core</span>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Digital Health PVT Ltd. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}