import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Star, Phone, Mail, MapPin, Clock, Check, Leaf, Sparkles,
  Shield, Droplets, Calendar, ArrowRight, Menu, X,
  Sofa, BedDouble, Wind, CalendarDays
} from 'lucide-react';
import { Link } from 'react-router';

/* ─────────────────────────── NAVIGATION ─────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <Leaf className={`w-6 h-6 transition-colors ${scrolled ? 'text-teal-700' : 'text-white'}`} />
            <span className={`text-xl font-semibold tracking-tight transition-colors font-serif ${scrolled ? 'text-teal-900' : 'text-white'}`}>
              Three Leaves Cleaning
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:opacity-80 ${
                  scrolled ? 'text-teal-900' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="bg-white text-teal-800 hover:bg-teal-50 rounded-full px-6 font-medium"
              variant="secondary"
              asChild
            >
              <a href="#contact">Get a Quote</a>
            </Button>
          </div>

          <button
            className={`lg:hidden p-2 ${scrolled ? 'text-teal-900' : 'text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-teal-900 font-medium py-2 hover:text-teal-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full mt-2" asChild>
              <a href="#contact" onClick={() => setMobileOpen(false)}>Get a Quote</a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─────────────────────────── HERO ─────────────────────────── */
function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-residential.jpg"
          alt="Clean modern home interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-teal-900/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/20 via-transparent to-teal-900/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        <p className="text-white/80 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-6">
          Sydney&apos;s Trusted Home Cleaners
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[0.95] mb-8">
          A Cleaner Home,
          <br />
          <span className="italic font-medium">A Happier You.</span>
        </h1>
        <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed">
          Professional home cleaning services across Sydney. From regular weekly cleans to end-of-lease and deep cleans — we make your home spotless so you can focus on living.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white text-teal-800 hover:bg-teal-50 rounded-full px-8 py-6 text-base font-semibold shadow-lg"
            asChild
          >
            <a href="#contact">
              Get Your Free Quote
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <Button
            size="lg"
            className="bg-amber-500 text-white hover:bg-amber-600 rounded-full px-8 py-6 text-base font-semibold shadow-lg border-0"
            asChild
          >
            <Link to="/book">
              <CalendarDays className="w-5 h-5 mr-2" />
              Book a Clean
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-12 sm:mt-16 pb-20">
          {[
            { num: '1000+', label: 'Homes Cleaned' },
            { num: '200+', label: 'Happy Families' },
            { num: '99%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{stat.num}</p>
              <p className="text-xs sm:text-sm text-white/70 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 60 480 10 720 10C960 10 1200 60 1440 30V60H0Z" fill="#f5f7f6" />
        </svg>
      </div>
    </section>
  );
}

/* ─────────────────────────── SERVICES ─────────────────────────── */
function ServicesSection() {
  const services = [
    {
      icon: Sparkles,
      title: 'Regular Home Cleaning',
      desc: 'Weekly, fortnightly, or monthly cleans tailored to your home. Kitchens, bathrooms, living areas, bedrooms — all thoroughly cleaned and refreshed.',
    },
    {
      icon: Shield,
      title: 'End of Lease Cleaning',
      desc: 'Get your full bond back with our comprehensive end-of-lease clean. Every surface, corner, and fixture cleaned to inspection standard.',
    },
    {
      icon: Droplets,
      title: 'Deep Cleaning',
      desc: 'A top-to-bottom intensive clean for when your home needs extra attention. Inside ovens, behind appliances, skirting boards, and more.',
    },
    {
      icon: Wind,
      title: 'Spring Cleaning',
      desc: 'Refresh your home seasonally. Declutter, reorganise, and deep clean every room. Perfect for a fresh start any time of year.',
    },
    {
      icon: Sofa,
      title: 'Post-Renovation Clean',
      desc: 'Construction dust and debris removed safely. We clean up after builders so you can enjoy your newly renovated space immediately.',
    },
    {
      icon: BedDouble,
      title: 'Carpet & Upholstery',
      desc: 'Professional carpet steam cleaning and upholstery care. Remove stains, odours, and allergens for a healthier home environment.',
    },
    {
      icon: Leaf,
      title: 'Garden & Outdoor Tidy',
      desc: 'Lawn mowing, hedge trimming, weeding, and general outdoor upkeep. Keep your property looking its best inside and out.',
    },
  ];

  return (
    <section id="services" className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">What We Do</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Home Cleaning Services
          </h2>
          <p className="text-teal-800/60 max-w-xl mx-auto text-lg">
            From routine maintenance to one-off deep cleans — we keep Sydney homes spotless.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Card key={s.title} className="group border border-teal-100 hover:border-teal-300 hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-6 lg:p-8">
                <div className="w-12 h-12 rounded-xl bg-teal-50 group-hover:bg-teal-100 flex items-center justify-center mb-5 transition-colors">
                  <s.icon className="w-6 h-6 text-teal-700" />
                </div>
                <h3 className="text-xl font-bold text-teal-950 mb-3">{s.title}</h3>
                <p className="text-teal-800/60 text-[15px] leading-relaxed">{s.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── WHAT'S INCLUDED ─────────────────────────── */
function WhatsIncludedSection() {
  const areas = [
    {
      title: 'Kitchen',
      tasks: ['Bench tops and splashbacks', 'Stovetop and oven (exterior)', 'Sink and taps polished', 'Cupboard doors wiped', 'Floors vacuumed and mopped', 'Bin emptied'],
    },
    {
      title: 'Bathroom',
      tasks: ['Shower screen and tiles', 'Toilet cleaned and sanitised', 'Vanity and mirror', 'Taps and fixtures polished', 'Floors cleaned', 'Towels folded neatly'],
    },
    {
      title: 'Living Areas',
      tasks: ['Dusting all surfaces', 'Furniture wiped down', 'Floors vacuumed and mopped', 'Skirting boards dusted', 'Light switches cleaned', 'Windowsills wiped'],
    },
    {
      title: 'Bedrooms',
      tasks: ['Beds made (linen changed on request)', 'Surfaces dusted', 'Mirrors cleaned', 'Floors vacuumed', 'Wardrobe exteriors wiped', 'Under-bed dusting'],
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Standard Clean Checklist</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            What&apos;s Included
          </h2>
          <p className="text-teal-800/60 max-w-xl mx-auto text-lg">
            Every regular home clean covers these areas as standard. Want something extra? Just ask.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area) => (
            <Card key={area.title} className="border border-teal-100 bg-[#fafcfc]">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-teal-950 mb-4 pb-3 border-b border-teal-100">{area.title}</h3>
                <ul className="space-y-2.5">
                  {area.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2 text-sm text-teal-800/70">
                      <Check className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── WHY CHOOSE US ─────────────────────────── */
function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Shield,
      title: 'Police Checked & Insured',
      desc: 'Every cleaner is police checked. We carry $10 million public liability insurance for your complete peace of mind.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Products',
      desc: 'Plant-based, biodegradable cleaning products that are safe for your family, pets, and the environment. No harsh chemicals.',
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      desc: 'Weekly, fortnightly, monthly, or one-off. We work around your schedule — including weekends.',
    },
    {
      icon: Star,
      title: 'Same Cleaner Every Time',
      desc: 'We assign you a dedicated cleaner who learns your home and preferences. No strangers every week.',
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Why Homeowners Choose Us</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            The Three Leaves Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-teal-700 flex items-center justify-center mx-auto mb-5 shadow-md">
                <r.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-teal-950 mb-2">{r.title}</h3>
              <p className="text-teal-800/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── PRICING ─────────────────────────── */
function PricingSection() {
  const plans = [
    {
      name: 'Regular Clean',
      price: '$50',
      unit: '/hr',
      popular: true,
      features: [
        'Experienced, vetted cleaner',
        'Eco-friendly products included',
        'Kitchen, bathrooms, living areas',
        'Same cleaner every visit',
        'Weekly, fortnightly, or monthly',
        'No lock-in contracts',
      ],
    },
    {
      name: 'Deep / Spring Clean',
      price: '$60',
      unit: '/hr',
      popular: false,
      features: [
        'Everything in regular clean',
        'Inside oven and microwave',
        'Behind and under furniture',
        'Skirting boards and window tracks',
        'Cabinet interiors (on request)',
        'Minimum 3 hours',
      ],
    },
    {
      name: 'End of Lease',
      price: 'From $350',
      unit: '',
      popular: false,
      features: [
        'Full bond-back guarantee',
        'Every room thoroughly cleaned',
        'Oven, rangehood, cupboards',
        'Carpet steam clean optional',
        'Receipt for your agent',
        'Re-clean if required',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Pricing</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-teal-800/60 max-w-xl mx-auto text-lg">
            No hidden fees. No surprises. Just honest pricing for quality cleaning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative border-0 shadow-sm hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'bg-teal-800 text-white md:scale-105' : 'bg-[#f5f7f6]'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-teal-950 font-semibold hover:bg-amber-400">
                  Most Popular
                </Badge>
              )}
              <CardContent className="p-6 lg:p-8">
                <h3 className={`text-lg font-semibold mb-2 ${plan.popular ? 'text-white/80' : 'text-teal-800/60'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-teal-950'}`}>
                    {plan.price}
                  </span>
                  {plan.unit && (
                    <span className={plan.popular ? 'text-white/70' : 'text-teal-800/50'}>{plan.unit}</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-teal-300' : 'text-teal-600'}`} />
                      <span className={plan.popular ? 'text-white/90' : 'text-teal-800/70'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full rounded-full font-medium ${
                    plan.popular
                      ? 'bg-white text-teal-800 hover:bg-teal-50'
                      : 'bg-teal-700 text-white hover:bg-teal-800'
                  }`}
                  asChild
                >
                  <a href="#contact">Get a Quote</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-xs text-teal-800/40 mt-8">
          *All prices include GST. End-of-lease pricing varies by property size. Contact us for an exact quote.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────── TESTIMONIALS ─────────────────────────── */
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Jessica & Mark T.',
      location: 'Parramatta',
      text: 'Three Leaves has been cleaning our home fortnightly for 8 months. Our cleaner is fantastic — thorough, reliable, and so friendly. Coming home to a spotless house is the best feeling.',
      rating: 5,
    },
    {
      name: 'Priya K.',
      location: 'Bankstown',
      text: 'I booked the end-of-lease clean and got my full bond back with zero issues. The agent even commented on how clean the place was. Worth every dollar.',
      rating: 5,
    },
    {
      name: 'The Henderson Family',
      location: 'Campbelltown',
      text: 'With three kids and two dogs, our house gets messy fast. Three Leaves comes every week and it genuinely changes how we live. The eco-friendly products are a big plus for us.',
      rating: 5,
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Testimonials</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950">
            Loved by Sydney Families
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <Card key={t.name} className="bg-white border-0 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-teal-900/80 leading-relaxed mb-6 text-[15px]">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-teal-50">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-teal-900 text-sm">{t.name}</p>
                    <p className="text-teal-700/60 text-xs">{t.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */
function FAQSection() {
  const faqs = [
    {
      q: 'What areas of Sydney do you service?',
      a: 'We cover all of Greater Sydney including the Inner West, Western Sydney, South-West (Campbelltown, Camden, Narellan), North Shore, and Eastern Suburbs. Contact us if you are unsure about your location.',
    },
    {
      q: 'Do I need to be home during the clean?',
      a: 'Not at all. Many of our clients provide a key or access code. We are fully insured and police-checked for your peace of mind. If you prefer to be home, that works too.',
    },
    {
      q: 'Are your cleaning products safe for pets and children?',
      a: 'Yes. We only use plant-based, biodegradable products with no harsh chemicals, fumes, or residues. They are completely safe for babies, pets, and people with allergies or sensitivities.',
    },
    {
      q: 'Will I get the same cleaner every time?',
      a: 'Absolutely. We assign you a dedicated cleaner who learns your home, your preferences, and your priorities. If your regular cleaner is away, we will let you know in advance.',
    },
    {
      q: 'What if I am not happy with the clean?',
      a: 'Contact us within 24 hours and we will re-clean the area at no charge. We stand by our work and want every client to be completely satisfied.',
    },
    {
      q: 'How do I book or get a quote?',
      a: 'Simply fill out the contact form below, call us on 0435 357 254, or send an email. We will ask a few questions about your home and provide a free, no-obligation quote.',
    },
  ];

  return (
    <section id="faq" className="py-14 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Common Questions</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Everything You Need to Know
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-[#f5f7f6] rounded-xl border-0 shadow-sm px-5 data-[state=open]:shadow-md transition-shadow">
              <AccordionTrigger className="text-left text-teal-900 font-semibold text-[15px] hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-teal-800/70 pb-5 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ─────────────────────────── SERVICE AREAS ─────────────────────────── */
function ServiceAreasSection() {
  const areas = [
    'Inner West', 'Western Sydney', 'South-West', 'Campbelltown', 'Camden', 'Narellan',
    'Bankstown', 'Parramatta', 'Liverpool', 'Penrith', 'North Shore', 'Eastern Suburbs',
  ];

  return (
    <section className="py-10 bg-[#f5f7f6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Service Areas</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-teal-950 mb-8">
          Servicing Homes Across Sydney
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {areas.map((area) => (
            <Badge key={area} variant="secondary" className="bg-white text-teal-700 border border-teal-200 px-4 py-2 text-sm font-medium">
              {area}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── CONTACT ─────────────────────────── */
function ContactSection() {
  return (
    <section id="contact" className="py-14 lg:py-20 bg-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: info */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-300/70 mb-3">Get In Touch</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready for a Cleaner Home?
            </h2>
            <p className="text-teal-100/80 text-lg leading-relaxed mb-10">
              Tell us about your home and we will send you a free, no-obligation quote within 24 hours.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-700 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-teal-300" />
                </div>
                <div>
                  <p className="text-xs text-teal-300/60 uppercase tracking-wide">Phone</p>
                  <p className="font-semibold">0435 357 254</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-700 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-teal-300" />
                </div>
                <div>
                  <p className="text-xs text-teal-300/60 uppercase tracking-wide">Email</p>
                  <p className="font-semibold">info@threeleavescleaning.com.au</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-700 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-teal-300" />
                </div>
                <div>
                  <p className="text-xs text-teal-300/60 uppercase tracking-wide">Service Area</p>
                  <p className="font-semibold">All of Greater Sydney</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-700 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-teal-300" />
                </div>
                <div>
                  <p className="text-xs text-teal-300/60 uppercase tracking-wide">Hours</p>
                  <p className="font-semibold">Mon–Sat: 7am–6pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <Card className="bg-white text-teal-900 border-0 shadow-2xl">
            <CardContent className="p-6 lg:p-8">
              <form className="space-y-4" name="residential-contact" method="POST" action="/" data-netlify="true">
                <input type="hidden" name="form-name" value="residential-contact" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-teal-900 mb-2 block">Your Name</label>
                    <Input name="name" placeholder="Jane Smith" className="rounded-lg border-teal-200" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-teal-900 mb-2 block">Phone</label>
                    <Input name="phone" placeholder="0412 345 678" className="rounded-lg border-teal-200" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Email</label>
                  <Input name="email" type="email" placeholder="jane@email.com" className="rounded-lg border-teal-200" />
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Suburb</label>
                  <Input name="suburb" placeholder="e.g. Parramatta" className="rounded-lg border-teal-200" />
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Service Needed</label>
                  <select name="service" className="w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                    <option value="">Select a service</option>
                    <option value="regular">Regular Home Cleaning</option>
                    <option value="deep">Deep / Spring Clean</option>
                    <option value="endoflease">End of Lease Clean</option>
                    <option value="postreno">Post-Renovation Clean</option>
                    <option value="carpet">Carpet Cleaning</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Property Details</label>
                  <Textarea
                    name="message"
                    placeholder="e.g. 3 bedroom house, 2 bathrooms, looking for fortnightly cleans..."
                    rows={4}
                    className="rounded-lg border-teal-200 resize-none"
                  />
                </div>
                <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full font-medium py-6">
                  <SendIcon className="w-4 h-4 mr-2" />
                  Get My Free Quote
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );
}

/* ─────────────────────────── FOOTER ─────────────────────────── */
function Footer() {
  return (
    <footer className="bg-teal-950 text-white/70 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-teal-400" />
              <span className="text-lg font-semibold text-white font-serif">Three Leaves Cleaning</span>
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              Fresh Spaces, Naturally Clean. Professional eco-friendly cleaning for homes and businesses across Sydney.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Services', 'Pricing', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2 text-sm">
              {['Regular Home Cleaning', 'End of Lease', 'Deep Cleaning', 'Spring Cleaning', 'Carpet Cleaning', 'Post-Renovation'].map((s) => (
                <li key={s}>
                  <span className="hover:text-white transition-colors cursor-pointer">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                0435 357 254
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                info@threeleavescleaning.com.au
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-teal-400" />
                Mon–Sat: 7am–6pm
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; 2026 Three Leaves Cleaning. ABN 64 531 400 288. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white/60 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────── MAIN COMPONENT ─────────────────────────── */
export default function ResidentialPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ServicesSection />
      <WhatsIncludedSection />
      <WhyChooseUsSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <ServiceAreasSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
