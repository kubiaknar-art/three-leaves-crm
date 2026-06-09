import { Button } from '@/components/ui/button';
import { Leaf, Heart, Shield, Users, Sparkles, Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export default function CaresLandingPage() {
  return (
    <div className="min-h-screen bg-[#f8f7fa] flex flex-col">
      {/* Hero — image underlay with purple overlay */}
      <section className="relative text-white overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/cares-hero.jpg)' }}
        />
        {/* Purple overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(108, 95, 142, 0.90), rgba(107, 95, 142, 0.85))' }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 sm:pb-16 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <Leaf className="w-8 h-8 text-white" />
            <span className="text-lg font-semibold font-serif tracking-tight text-white/90">
              Three Leaves Cares
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[0.95] mb-4">
            Care That Feels
            <br />
            <span className="italic font-medium">Like Family.</span>
          </h1>

          <p className="text-white/80 text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-6">
            NDIS cleaning, support coordination, and care packages across Sydney.
            Delivered with compassion, professionalism, and respect.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="bg-white rounded-full px-8 py-5 text-base font-semibold shadow-lg hover:bg-white/90" style={{ color: '#6B5F8E' }}>
              <Link to="/cares/services">
                Our Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild className="rounded-full px-8 py-5 text-base font-medium border-0" style={{ backgroundColor: 'white', color: '#6B5F8E' }}>
              <a href="tel:0435357254">
                <Phone className="w-4 h-4 mr-2" />
                Call Us Today
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60V30C240 60 480 10 720 10C960 10 1200 60 1440 30V60H0Z" fill="#f8f7fa" />
          </svg>
        </div>
      </section>

      {/* NDIS Banner */}
      <section className="max-w-4xl mx-auto px-4 mb-8">
        <div className="rounded-xl p-4 flex items-center gap-3" style={{ backgroundColor: '#F0EDF5', borderColor: '#DCD7E5', borderWidth: 1 }}>
          <Shield className="w-5 h-5 flex-shrink-0" style={{ color: '#7C709F' }} />
          <p className="text-sm" style={{ color: '#5A4F7A' }}>
            <span className="font-semibold" style={{ color: '#4A3F6A' }}>Registered NDIS Provider.</span> We work with self-managed, plan-managed, and agency-managed NDIS participants across Sydney.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: '#4A3F6A' }}>How We Can Help</h2>
          <p className="max-w-md mx-auto" style={{ color: '#7C709F' }}>Support services designed around you — flexible, personalised, and delivered with care.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: Sparkles, title: 'NDIS Cleaning', desc: 'Domestic cleaning funded through your NDIS plan. Regular home cleans, deep cleans, and end-of-lease services for participants.' },
            { icon: Users, title: 'Support Coordination', desc: 'We help you navigate your NDIS plan, connect with providers, and make sure you\'re getting the most from your funding.' },
            { icon: Heart, title: 'Care Packages', desc: 'Bundled care services tailored to your needs. Cleaning, organisation, and support — all in one personalised package.' },
          ].map((s, i) => (
            <Link to="/cares/services" key={i} className="group">
              <div className="bg-white border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg h-full" style={{ borderColor: '#E8E4F0' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors" style={{ backgroundColor: '#F0EDF5' }}>
                  <s.icon className="w-6 h-6" style={{ color: '#7C709F' }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: '#4A3F6A' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#7C709F' }}>{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white border-y py-12 mb-12" style={{ borderColor: '#E8E4F0' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: '#4A3F6A' }}>Why Families Choose Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Compassionate Care', desc: 'We treat every participant like family. Respect, dignity, and understanding come first.' },
              { icon: Shield, title: 'NDIS Registered', desc: 'Fully compliant with NDIS standards. We handle the paperwork so you don\'t have to.' },
              { icon: Users, title: 'Experienced Team', desc: 'Our background in healthcare and emergency services means we know how to care under pressure.' },
              { icon: Sparkles, title: 'Linked to Cleaning', desc: 'Through Three Leaves Cleaning, we offer seamless NDIS-funded cleaning services.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: '#F0EDF5' }}>
                  <item.icon className="w-5 h-5" style={{ color: '#7C709F' }} />
                </div>
                <h4 className="font-semibold mb-1" style={{ color: '#4A3F6A' }}>{item.title}</h4>
                <p className="text-sm" style={{ color: '#7C709F' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connection to TLC */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 mb-12">
        <div className="rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6" style={{ background: 'linear-gradient(to right, #F0EDF5, #E8F4F2)' }}>
          <div className="flex-shrink-0 flex items-center gap-3">
            <Leaf className="w-10 h-10 text-white" style={{ color: '#7C709F' }} />
            <span className="text-2xl" style={{ color: '#B8B0D0' }}>+</span>
            <Leaf className="w-10 h-10" style={{ color: '#0D776C' }} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1" style={{ color: '#4A3F6A' }}>Part of the Three Leaves Family</h3>
            <p className="text-sm" style={{ color: '#7C709F' }}>
              Three Leaves Cares works hand-in-hand with <Link to="/cares" className="font-medium hover:underline" style={{ color: '#0D776C' }}>Three Leaves Cleaning</Link> to provide NDIS-funded cleaning services. One family, two services, seamless care.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: '#4A3F6A' }}>Ready to Get Started?</h2>
        <p className="mb-6" style={{ color: '#7C709F' }}>Whether you're a participant, family member, or support coordinator — we're here to help.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="rounded-full px-8 py-5 text-base font-semibold text-white shadow-lg" style={{ backgroundColor: '#7C709F' }}>
            <a href="tel:0435357254">
              <Phone className="w-4 h-4 mr-2" />
              Call 0435 357 254
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full px-8 py-5 text-base font-medium" style={{ borderColor: '#DCD7E5', color: '#6B5F8E' }}>
            <a href="mailto:info@threeleavescares.com.au">
              <Mail className="w-4 h-4 mr-2" />
              Email Us
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-4 px-4 mt-auto" style={{ borderTop: '1px solid #E8E4F0' }}>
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
