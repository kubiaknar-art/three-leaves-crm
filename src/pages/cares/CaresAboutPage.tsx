import { Button } from '@/components/ui/button';
import { Leaf, Heart, Shield, Users, Phone, Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

const PURPLE = '#7C709F';
const PURPLE_DARK = '#4A3F6A';
const PURPLE_MID = '#6B5F8E';
const PURPLE_LIGHT = '#F0EDF5';
const PURPLE_TEXT = '#5A4F7A';
const BORDER = '#E8E4F0';

export default function CaresAboutPage() {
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

        <h1 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: PURPLE_DARK }}>Our Story</h1>
        <p className="mb-8 max-w-lg" style={{ color: PURPLE_TEXT }}>
          Two brothers, one mission: to bring compassionate, professional care to Sydney's NDIS community.
        </p>

        {/* Story */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-8" style={{ border: `1px solid ${BORDER}` }}>
          <p className="leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
            Three Leaves Cares was born from the same place as Three Leaves Cleaning — a family committed to helping others. Founded by two brothers, one a firefighter and the other a doctor, we understand what it means to care for people when they need it most.
          </p>
          <p className="leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
            Through our work in emergency services and healthcare, we saw firsthand how important it is for people with disabilities to have reliable, compassionate support in their daily lives. Too often, we heard stories of participants struggling to navigate the NDIS, connect with trustworthy providers, or simply keep their homes clean and safe.
          </p>
          <p className="leading-relaxed mb-4" style={{ color: PURPLE_TEXT }}>
            We started Three Leaves Cares to change that. By combining our cleaning expertise with dedicated support coordination, we offer a holistic approach to care that treats every participant like family.
          </p>
          <p className="leading-relaxed" style={{ color: PURPLE_TEXT }}>
            The "Three Leaves" name honours our mother's three sons and her love of gardening — a reminder that growth, care, and nurturing are at the heart of everything we do.
          </p>
        </div>

        {/* Values */}
        <h2 className="text-2xl font-bold mb-4" style={{ color: PURPLE_DARK }}>What We Stand For</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Heart, title: 'Compassion First', desc: 'Every interaction is guided by empathy and understanding. We see the person, not the plan.' },
            { icon: Shield, title: 'Professional Standards', desc: 'NDIS registered, fully insured, and committed to the highest quality of care.' },
            { icon: Users, title: 'Family Approach', desc: "We're not a faceless corporation. We're a family business that treats you like family." },
          ].map((value, i) => (
            <div key={i} className="bg-white rounded-xl p-5" style={{ border: `1px solid ${BORDER}` }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: PURPLE_LIGHT }}>
                <value.icon className="w-5 h-5" style={{ color: PURPLE }} />
              </div>
              <h3 className="font-bold mb-1" style={{ color: PURPLE_DARK }}>{value.title}</h3>
              <p className="text-sm" style={{ color: PURPLE_TEXT }}>{value.desc}</p>
            </div>
          ))}
        </div>

        {/* NDIS Commitment */}
        <div className="rounded-2xl p-6 sm:p-8 text-white mb-8" style={{ background: `linear-gradient(to right, ${PURPLE}, ${PURPLE_MID})` }}>
          <h2 className="text-xl font-bold mb-3">Our NDIS Commitment</h2>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            We are committed to upholding the NDIS Code of Conduct and delivering services that respect the rights, dignity, and autonomy of every participant. We work transparently, communicate clearly, and always put your needs first.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {['NDIS Code of Conduct compliant', 'Worker screening & police checks', 'Fully insured & qualified', 'Regular training & development'].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                <Shield className="w-4 h-4 flex-shrink-0" style={{ color: '#B8B0D0' }} />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-4">
          <h3 className="text-xl font-bold mb-2" style={{ color: PURPLE_DARK }}>Want to Know More?</h3>
          <p className="mb-4" style={{ color: PURPLE_TEXT }}>We're always happy to chat about how we can support you or your loved ones.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="rounded-full px-8 py-5 text-base font-semibold text-white" style={{ backgroundColor: PURPLE }}>
              <a href="tel:0435357254">
                <Phone className="w-4 h-4 mr-2" />
                Call 0435 357 254
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-8 py-5 text-base font-medium" style={{ borderColor: '#DCD7E5', color: PURPLE_MID }}>
              <a href="mailto:info@threeleavescares.com.au">
                <Mail className="w-4 h-4 mr-2" />
                Email Us
              </a>
            </Button>
          </div>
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
