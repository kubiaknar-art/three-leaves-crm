import { Button } from '@/components/ui/button';
import { Leaf, Building2, Home, Phone, Mail, Calendar } from 'lucide-react';
import { Link } from 'react-router';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f5f7f6] flex flex-col">
      {/* Hero — teal gradient background */}
      <section className="relative bg-gradient-to-b from-teal-700 to-teal-800 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pb-16 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Leaf className="w-5 h-5 text-white" />
            <span className="text-lg font-semibold font-serif tracking-tight text-white/90">
              Three Leaves Cleaning
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.92] mb-3">
            Fresh Spaces,
            <br />
            <span className="italic font-medium">Naturally Clean.</span>
          </h1>

          <p className="text-white/65 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            Professional eco-friendly cleaning across Sydney. No lock-in contracts, no hidden fees.
          </p>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60V30C240 60 480 10 720 10C960 10 1200 60 1440 30V60H0Z" fill="#f5f7f6" />
          </svg>
        </div>
      </section>

      {/* Choice Cards */}
      <section className="flex-1 flex items-start pt-2 sm:pt-3 pb-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">
          <div className="flex justify-center mb-5">
            <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white rounded-full px-8 py-5 text-base font-semibold shadow-lg">
              <Link to="/book">
                <Calendar className="w-5 h-5 mr-2" />
                Book a Clean
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {/* Residential */}
            <Link to="/residential" className="group h-full">
              <div className="bg-white border border-teal-100 hover:border-teal-400 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-lg h-full flex flex-col text-center">
                <div className="w-12 h-12 rounded-xl bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center mx-auto mb-3 transition-colors">
                  <Home className="w-6 h-6 text-teal-700" />
                </div>
                <h2 className="text-lg font-bold text-teal-950 mb-1.5">Residential Cleaning</h2>
                <p className="text-teal-800/60 text-sm leading-relaxed mb-4 flex-1">
                  Homes, apartments, and rental properties. Regular cleans, end-of-lease, spring cleaning, and deep cleans.
                </p>
                <Button className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8 font-medium">
                  Get a Home Quote
                </Button>
              </div>
            </Link>

            {/* Commercial */}
            <Link to="/commercial" className="group h-full">
              <div className="bg-white border border-teal-100 hover:border-teal-400 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-lg h-full flex flex-col text-center">
                <div className="w-12 h-12 rounded-xl bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center mx-auto mb-3 transition-colors">
                  <Building2 className="w-6 h-6 text-teal-700" />
                </div>
                <h2 className="text-lg font-bold text-teal-950 mb-1.5">Commercial Cleaning</h2>
                <p className="text-teal-800/60 text-sm leading-relaxed mb-4 flex-1">
                  Offices, retail, gyms, medical centres, and strata. After-hours, fully insured.
                </p>
                <Button className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8 font-medium">
                  Get a Business Quote
                </Button>
              </div>
            </Link>

            {/* Three Leaves Cares */}
            <a href="https://threeleavescares.com.au" target="_blank" rel="noopener noreferrer" className="group h-full">
              <div className="bg-white border rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:shadow-lg h-full flex flex-col text-center" style={{ borderColor: '#E8E4F0' }}>
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Leaf className="w-10 h-10" style={{ color: '#7C709F' }} />
                </div>
                <h2 className="text-lg font-bold mb-1.5" style={{ color: '#4A3F6A' }}>Three Leaves Cares</h2>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: '#7C709F' }}>
                  NDIS cleaning, support coordination, and care packages. Care that feels like family.
                </p>
                <Button className="rounded-full px-8 font-medium text-white" style={{ backgroundColor: '#7C709F' }}>
                  Explore Care Services
                </Button>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-3 px-4 mt-3 mb-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-teal-700/50">
          <p>&copy; 2026 Three Leaves Cleaning. ABN 64 531 400 288.</p>
          <div className="flex items-center gap-4">
            <a href="tel:0435357254" className="flex items-center gap-1 hover:text-teal-700 transition-colors">
              <Phone className="w-3 h-3" />
              0435 357 254
            </a>
            <a href="mailto:info@threeleavescleaning.com.au" className="flex items-center gap-1 hover:text-teal-700 transition-colors">
              <Mail className="w-3 h-3" />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
