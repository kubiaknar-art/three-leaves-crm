import { Button } from '@/components/ui/button';
import { Leaf, Sparkles, Users, Heart, Package, CheckCircle, Phone, Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

const PURPLE = '#7C709F';
const PURPLE_DARK = '#4A3F6A';
const PURPLE_MID = '#6B5F8E';
const PURPLE_LIGHT = '#F0EDF5';
const PURPLE_TEXT = '#5A4F7A';
const BORDER = '#E8E4F0';

export default function CaresServicesPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f7fa' }}>
      {/* Header */}
      <header style={{ background: `linear-gradient(to right, ${PURPLE}, ${PURPLE_MID})` }} className="text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/cares" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Leaf className="w-6 h-6 text-white" />
            <span className="font-semibold font-serif text-white/90">Three Leaves Cares</span>
          </Link>
          <Button asChild size="sm" className="rounded-full border-0" style={{ backgroundColor: 'white', color: '#6B5F8E' }}>
            <a href="tel:0435357254">
              <Phone className="w-3 h-3 mr-1" />
              Call
            </a>
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <Link to="/cares" className="inline-flex items-center text-sm mb-6 hover:underline" style={{ color: PURPLE }}>
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Three Leaves Cares
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: PURPLE_DARK }}>Our Services</h1>
        <p className="mb-10 max-w-lg" style={{ color: PURPLE_TEXT }}>
          NDIS-registered support services delivered with compassion and professionalism across Sydney.
        </p>

        {/* NDIS Cleaning */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6" style={{ border: `1px solid ${BORDER}` }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: PURPLE_LIGHT }}>
              <Sparkles className="w-6 h-6" style={{ color: PURPLE }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>NDIS Cleaning</h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
                Professional domestic cleaning services funded through your NDIS plan. We help participants maintain a clean, safe, and healthy home environment. Delivered by our experienced team through <Link to="/cares" className="font-medium hover:underline" style={{ color: '#0D776C' }}>Three Leaves Cleaning</Link>.
              </p>
              <h4 className="font-semibold text-sm mb-2" style={{ color: PURPLE_DARK }}>What's Included:</h4>
              <div className="grid sm:grid-cols-2 gap-2 mb-4">
                {['Regular home cleaning', 'Kitchen & bathroom deep clean', 'Vacuuming & mopping', 'Dusting & surface cleaning', 'Laundry assistance', 'End-of-lease cleaning', 'Spring deep cleans', 'Decluttering support'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm" style={{ color: PURPLE_TEXT }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: PURPLE }} />
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-lg p-3 text-sm" style={{ backgroundColor: PURPLE_LIGHT, color: PURPLE_TEXT }}>
                <span className="font-semibold" style={{ color: PURPLE_DARK }}>NDIS Categories:</span> Assistance with Daily Life (Core Supports) — Category 1
              </div>
            </div>
          </div>
        </div>

        {/* Support Coordination */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6" style={{ border: `1px solid ${BORDER}` }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: PURPLE_LIGHT }}>
              <Users className="w-6 h-6" style={{ color: PURPLE }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>Support Coordination</h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
                Navigating the NDIS can be overwhelming. Our support coordinators help you understand your plan, connect with the right providers, and ensure you're getting the full benefit of your funding.
              </p>
              <h4 className="font-semibold text-sm mb-2" style={{ color: PURPLE_DARK }}>What We Do:</h4>
              <div className="grid sm:grid-cols-2 gap-2 mb-4">
                {['Plan review & understanding', 'Provider connections', 'Service agreement support', 'Progress tracking', 'Plan review preparation', 'Crisis support', 'Goal setting assistance', 'Budget management'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm" style={{ color: PURPLE_TEXT }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: PURPLE }} />
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-lg p-3 text-sm" style={{ backgroundColor: PURPLE_LIGHT, color: PURPLE_TEXT }}>
                <span className="font-semibold" style={{ color: PURPLE_DARK }}>NDIS Categories:</span> Support Coordination (Capacity Building) — Category 7
              </div>
            </div>
          </div>
        </div>

        {/* Care Packages */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6" style={{ border: `1px solid ${BORDER}` }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: PURPLE_LIGHT }}>
              <Package className="w-6 h-6" style={{ color: PURPLE }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>Care Packages</h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
                Bundled care services designed around your specific needs. We combine cleaning, organisation, and support into one seamless package — simplifying your care and reducing the number of providers you need to manage.
              </p>
              <div className="grid sm:grid-cols-3 gap-3 mb-4">
                {[
                  { name: 'Essential Care', desc: 'Weekly clean + fortnightly check-in' },
                  { name: 'Comprehensive Care', desc: 'Twice-weekly clean + weekly support coord' },
                  { name: 'Full Support', desc: 'Daily support + cleaning + coordination' },
                ].map((pkg, i) => (
                  <div key={i} className="rounded-lg p-3" style={{ backgroundColor: PURPLE_LIGHT }}>
                    <Heart className="w-4 h-4 mb-1" style={{ color: PURPLE }} />
                    <h5 className="font-semibold text-sm" style={{ color: PURPLE_DARK }}>{pkg.name}</h5>
                    <p className="text-xs" style={{ color: PURPLE_TEXT }}>{pkg.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm" style={{ color: PURPLE_TEXT }}>
                All packages are fully customisable. We work with you, your family, and your support coordinator to design the right level of care.
              </p>
            </div>
          </div>
        </div>

        {/* NDIS Gardening & Outdoor Maintenance */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6" style={{ border: `1px solid ${BORDER}` }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: PURPLE_LIGHT }}>
              <Leaf className="w-6 h-6" style={{ color: PURPLE }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>Gardening & Outdoor Maintenance</h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
                NDIS-funded gardening and outdoor upkeep to help participants maintain a safe, tidy, and enjoyable outdoor space. Lawn mowing, hedge trimming, weeding, and general yard care.
              </p>
              <h4 className="font-semibold text-sm mb-2" style={{ color: PURPLE_DARK }}>What's Included:</h4>
              <div className="grid sm:grid-cols-2 gap-2 mb-4">
                {[
                  'Lawn mowing & edging',
                  'Hedge & shrub trimming',
                  'Weeding & garden bed tidy',
                  'Pathway & patio clearing',
                  'Green waste removal',
                  'Seasonal garden clean-ups',
                  'Outdoor safety checks',
                  'Planter box maintenance',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm" style={{ color: PURPLE_TEXT }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: PURPLE }} />
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-lg p-3 text-sm" style={{ backgroundColor: PURPLE_LIGHT, color: PURPLE_TEXT }}>
                <span className="font-semibold" style={{ color: PURPLE_DARK }}>NDIS Categories:</span> Assistance with Daily Life (Core Supports) — Category 1
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-6">
          <h3 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>Not Sure What You Need?</h3>
          <p className="mb-4" style={{ color: PURPLE_TEXT }}>Call us for a free, no-obligation chat about your situation.</p>
          <Button asChild className="rounded-full px-8 py-5 text-base font-semibold text-white" style={{ backgroundColor: PURPLE }}>
            <a href="tel:0435357254">
              <Phone className="w-4 h-4 mr-2" />
              Call 0435 357 254
            </a>
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-4 px-4 mt-auto" style={{ borderTop: `1px solid ${BORDER}` }}>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: '#9B8FBF' }}>
          <p>&copy; 2026 Three Leaves Cares.</p>
          <div className="flex items-center gap-4">
            <a href="tel:0435357254" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
              <Phone className="w-3 h-3" />
              0435 357 254
            </a>
            <a href="mailto:info@threeleavescares.com.au" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
              <Mail className="w-3 h-3" />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
