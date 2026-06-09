import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Star, Phone, Mail, MapPin, Clock, Check, Leaf, Sparkles, Users, Calendar,
  ArrowRight, Menu, X, ChevronRight, Quote, Building2, Store, Home,
  FileText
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
    { label: 'Gallery', href: '#gallery' },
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

          {/* Desktop nav */}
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

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 ${scrolled ? 'text-teal-900' : 'text-white'}`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Bright modern office"
          className="w-full h-full object-cover"
        />
        {/* Light airy overlay - NOT heavy dark */}
        <div className="absolute inset-0 bg-teal-900/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/30 via-transparent to-teal-900/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        <p className="text-white/80 text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase mb-6 animate-fade-in">
          Sydney&apos;s Premier Commercial Cleaners
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95] mb-6 animate-slide-up">
          A Clean That
          <br />
          <span className="italic font-medium">Works As Hard As You.</span>
        </h1>
        <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.15s' }}>
          Professional cleaning services for offices, retail, and commercial spaces across Sydney and surrounds. Eco-friendly products. Trained professionals. Spotless results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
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
              <Calendar className="w-5 h-5 mr-2" />
              Book a Clean
            </Link>
          </Button>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-12 sm:mt-16 pb-32 sm:pb-28 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          {[
            { num: '500+', label: 'Spaces Cleaned' },
            { num: '50+', label: 'Happy Clients' },
            { num: '99%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">{stat.num}</p>
              <p className="text-xs sm:text-sm text-white/70 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 60 480 10 720 10C960 10 1200 60 1440 30V60H0Z" fill="#f5f7f6" />
        </svg>
      </div>
    </section>
  );
}

/* ─────────────────────────── TRUST / TESTIMONIALS ─────────────────────────── */
function TrustSection() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Facilities Manager',
      company: 'Meridian Group',
      text: 'Three Leaves transformed our office environment. Their attention to detail is remarkable — every corner, every surface, perfectly clean. Our team has noticed the difference.',
      rating: 5,
    },
    {
      name: 'James Chen',
      role: 'Property Manager',
      company: 'Sydney Tower',
      text: 'We have used Three Leaves for our lobby and common areas for 6 months now. Reliable, professional, and always on time. Best cleaning service we have engaged in 10 years.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Operations Director',
      company: 'Harbour Retail',
      text: 'Our retail stores need to look immaculate every single day. Three Leaves delivers consistently. Their eco-friendly products are a huge bonus for our brand values.',
      rating: 5,
    },
  ];

  const clients = ['Meridian Group', 'Sydney Tower', 'Apex Strata', 'Harbour Retail', 'Pacific Offices', 'North Shore Medical'];

  return (
    <section className="bg-[#f5f7f6] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client logos */}
        <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-10">
          Trusted Across Sydney
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 mb-20">
          {clients.map((client) => (
            <span key={client} className="text-lg font-semibold text-teal-900/30 font-serif tracking-wide">
              {client}
            </span>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Testimonials</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950">
            Loved by Sydney Businesses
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
                <Quote className="w-8 h-8 text-teal-200 mb-3" />
                <p className="text-teal-900/80 leading-relaxed mb-6 text-[15px]">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-teal-50">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-teal-900 text-sm">{t.name}</p>
                    <p className="text-teal-700/60 text-xs">{t.role}, {t.company}</p>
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

/* ─────────────────────────── SERVICES ─────────────────────────── */
function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: 'Office Cleaning',
      desc: 'Daily, weekly, or custom schedules to keep your workspace spotless and productive. We work around your hours.',
    },
    {
      icon: Store,
      title: 'Retail & Hospitality',
      desc: 'Present a pristine environment that impresses customers and meets health standards. First impressions matter.',
    },
    {
      icon: Home,
      title: 'Strata & Common Areas',
      desc: 'Reliable maintenance of shared spaces, lobbies, hallways, and outdoor areas. Keep residents happy.',
    },
    {
      icon: Sparkles,
      title: 'Deep Cleaning',
      desc: 'Intensive cleans for end-of-lease, post-construction, or seasonal refreshes. We do not miss a spot.',
    },
    {
      icon: Leaf,
      title: 'Grounds & Garden Maintenance',
      desc: 'Mowing, hedging, weed control, and outdoor upkeep for strata, offices, and commercial properties. A complete exterior solution.',
    },
  ];

  return (
    <section id="services" className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">What We Do</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Services Built for Your Space
          </h2>
          <p className="text-teal-800/60 max-w-xl mx-auto text-lg">
            From daily office maintenance to deep commercial cleans, we deliver spotless results with eco-friendly products.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

/* ─────────────────────────── HOW IT WORKS ─────────────────────────── */
function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      title: 'Get In Touch',
      desc: 'Call us on 0435 357 254, email, or fill out the contact form on this page.',
      icon: Phone,
    },
    {
      num: '02',
      title: 'Talk to Our Experts',
      desc: 'We will discuss your space, schedule, and specific cleaning requirements over the phone or on-site.',
      icon: Users,
    },
    {
      num: '03',
      title: 'Receive Your Quote',
      desc: 'We will send you a professional, itemised proposal with transparent pricing within 24 hours.',
      icon: FileText,
    },
    {
      num: '04',
      title: 'We Start Cleaning',
      desc: 'Accept the quote and we begin immediately — no lock-in contracts, no hidden fees.',
      icon: Sparkles,
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">How It Works</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Simple Steps, Spotless Results
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="relative text-center">
              <div className="w-16 h-16 rounded-2xl bg-teal-700 flex items-center justify-center mx-auto mb-5 shadow-md">
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <span className="text-4xl font-bold text-teal-200 absolute top-0 right-4 sm:right-8 font-serif">{step.num}</span>
              <h3 className="text-lg font-bold text-teal-950 mb-2">{step.title}</h3>
              <p className="text-teal-800/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── GALLERY ─────────────────────────── */
function GallerySection() {
  const items = [
    { img: '/gallery-retail.jpg', label: 'Retail Store — Bondi Junction', type: 'Retail Cleaning' },
    { img: '/gallery-medical.jpg', label: 'Medical Centre — North Sydney', type: 'Disinfection Services' },
    { img: '/gallery-lobby.jpg', label: 'Strata Lobby — CBD', type: 'Strata Cleaning' },
  ];

  return (
    <section id="gallery" className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">The Results</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            See the Three Leaves Difference
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.label} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm text-xs mb-2">
                  {item.type}
                </Badge>
                <p className="text-white font-semibold text-sm">{item.label}</p>
              </div>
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
      name: 'Hourly Cleaning',
      price: '$55',
      unit: '/hr',
      popular: true,
      features: [
        'Experienced, vetted cleaners',
        'Eco-friendly products included',
        'Flexible scheduling',
        'Satisfaction guaranteed',
        'No lock-in contracts',
      ],
    },
    {
      name: 'Per Square Metre',
      price: '$3.00',
      unit: '/sqm',
      popular: false,
      features: [
        'Experienced, vetted cleaners',
        'Eco-friendly products included',
        'Flexible scheduling',
        'Satisfaction guaranteed',
        'Ideal for large spaces & warehouses',
      ],
    },
    {
      name: 'Contract Cleaning',
      price: 'Custom',
      unit: '',
      popular: false,
      features: [
        'Weekly, fortnightly, or monthly',
        'Dedicated account manager',
        'Priority scheduling',
        'Detailed reporting',
        'Discounted rates',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Pricing</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Competitive Rates, No Hidden Fees
          </h2>
          <p className="text-teal-800/60 max-w-xl mx-auto text-lg">
            Premium service without the premium markup. Transparent pricing, always.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative border-0 shadow-sm hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'bg-teal-800 text-white md:scale-105' : 'bg-white'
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
                  <a href="#contact">{plan.name === 'Contract Cleaning' ? 'Contact Us' : 'Get a Quote'}</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center text-xs text-teal-800/40 mt-8">
          *Minimum 3-hour booking. Public holiday rates may apply. All prices incl. GST.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────── COST CALCULATOR ─────────────────────────── */
function CostCalculator() {
  const [service, setService] = useState('');
  const [size, setSize] = useState('');
  const [hours, setHours] = useState('');
  const [estimate, setEstimate] = useState<number | null>(null);

  const rates: Record<string, number> = {
    office: 55,
    retail: 55,
    strata: 50,
    deep: 65,
    carpet: 50,
    disinfect: 65,
  };

  const calculate = () => {
    if (!service) return;
    const rate = rates[service] || 55;
    let total = 0;
    if (size) {
      total = Math.max(parseFloat(size) * rate * 0.15, rate * 3);
    } else if (hours) {
      total = parseFloat(hours) * rate;
    } else {
      total = rate * 3;
    }
    setEstimate(Math.round(total));
  };

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Cost Calculator</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Get a Quick Price Estimate
          </h2>
        </div>

        <Card className="border border-teal-100 shadow-lg">
          <CardContent className="p-6 lg:p-10">
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="text-sm font-medium text-teal-900 mb-2 block">Service Type</label>
                <Select onValueChange={setService}>
                  <SelectTrigger className="rounded-lg border-teal-200">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="office">Office Cleaning ($55/hr)</SelectItem>
                    <SelectItem value="retail">Retail & Hospitality ($55/hr)</SelectItem>
                    <SelectItem value="strata">Strata & Common Areas ($50/hr)</SelectItem>
                    <SelectItem value="deep">Deep Cleaning ($65/hr)</SelectItem>
                    <SelectItem value="carpet">Carpet & Floor Care ($50/hr)</SelectItem>
                    <SelectItem value="disinfect">Disinfection Services ($65/hr)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-teal-900 mb-2 block">Size (sqm)</label>
                <Input
                  type="number"
                  placeholder="e.g. 200"
                  value={size}
                  onChange={(e) => { setSize(e.target.value); setHours(''); }}
                  className="rounded-lg border-teal-200"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-teal-900 mb-2 block">Hours</label>
                <Input
                  type="number"
                  placeholder="e.g. 4"
                  value={hours}
                  onChange={(e) => { setHours(e.target.value); setSize(''); }}
                  className="rounded-lg border-teal-200"
                />
              </div>
            </div>

            <Button onClick={calculate} className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full font-medium py-6">
              Calculate Estimate
            </Button>

            {estimate !== null && (
              <div className="mt-6 p-5 bg-teal-50 rounded-xl text-center animate-fade-in">
                <p className="text-sm text-teal-800/70 mb-1">Estimated Cost</p>
                <p className="text-4xl font-bold text-teal-800">${estimate}</p>
                <p className="text-xs text-teal-700/50 mt-2">This is an estimate only. Contact us for a precise quote.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */
function FAQSection() {
  const faqs = [
    {
      q: 'What areas of Sydney do you service?',
      a: 'We cover all of Greater Sydney including the CBD, Inner West, North Shore, Eastern Suburbs, Western Sydney, Northern Beaches, and Sutherland Shire. Contact us if you are unsure about your location.',
    },
    {
      q: 'Are your cleaning products eco-friendly?',
      a: 'Yes. We use plant-based, biodegradable cleaning products that are safe for people, pets, and the environment. No harsh chemicals — just effective, natural cleanliness.',
    },
    {
      q: 'Do I need to provide any equipment?',
      a: 'Not at all. Our teams arrive fully equipped with all necessary cleaning supplies, tools, and equipment. If you have specific product preferences, just let us know.',
    },
    {
      q: 'Can I schedule cleaning outside business hours?',
      a: 'Absolutely. We offer flexible scheduling including early morning, evening, and weekend cleans to minimise disruption to your business operations.',
    },
    {
      q: 'What happens if I am not satisfied with the clean?',
      a: 'We stand by our work. If you are not completely happy, contact us within 24 hours and we will re-clean the area at no additional charge.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Simply fill out the contact form below or call us directly. We will discuss your requirements and provide a free, no-obligation quote tailored to your space.',
    },
  ];

  return (
    <section id="faq" className="py-14 lg:py-20 bg-[#f5f7f6]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">Common Questions</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Everything You Need to Know
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white rounded-xl border-0 shadow-sm px-5 data-[state=open]:shadow-md transition-shadow">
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

/* ─────────────────────────── BLOG ─────────────────────────── */
function BlogSection() {
  const posts = [
    {
      category: 'Commercial Cleaning',
      title: 'Why Commercial Cleaning Is More Important Than Ever',
      desc: 'Post-pandemic workplace hygiene standards have permanently changed. Here is what Sydney businesses need to know about keeping their spaces safe and compliant.',
      readTime: '4 min read',
      quote: '"A clean workplace is not just about appearances — it is about employee health and productivity."',
      article: `The COVID-19 pandemic fundamentally changed how we think about cleanliness in the workplace. What was once considered "good enough" is no longer acceptable for employees and clients alike. Businesses across Australia are now expected to maintain higher standards of hygiene — and for good reason.

Studies show that a clean workplace directly impacts employee productivity, reduces sick days, and creates a positive impression on clients and visitors. In fact, a survey by the International Sanitary Supply Association found that 94% of workers report feeling more productive in a clean environment.

What Changed After the Pandemic

Before 2020, many businesses treated cleaning as an afterthought — a quick vacuum and empty the bins was often considered sufficient. Today, expectations have shifted dramatically:

• Regular disinfection of high-touch surfaces (door handles, light switches, shared equipment)
• Improved air quality management and ventilation cleaning
• Stricter bathroom hygiene protocols
• Increased frequency of professional deep cleaning
• Documentation and compliance with health regulations

Why Professional Cleaning Matters

While daily tidying by staff helps, it cannot replace professional commercial cleaning. Trained cleaners use hospital-grade disinfectants, specialised equipment, and proven techniques to eliminate bacteria, viruses, and allergens that regular cleaning misses.

For businesses in healthcare, food service, and childcare, professional cleaning is not optional — it is a legal requirement. But even offices and retail spaces benefit enormously from a professional approach. Clean spaces mean healthier staff, happier customers, and a stronger bottom line.

What to Look for in a Commercial Cleaner

When choosing a commercial cleaning partner, look for fully insured providers who use eco-friendly products and can work around your schedule. Ask about their staff training, quality assurance processes, and whether they offer after-hours service to avoid disrupting your operations.

The right cleaning partner does not just maintain your space — they help protect your reputation, your people, and your peace of mind.`,
    },
    {
      category: 'Eco-Friendly',
      title: 'The Truth About Green Cleaning Products',
      desc: 'Not all "eco-friendly" cleaners are created equal. Learn what to look for in genuinely sustainable cleaning solutions and how to spot greenwashing.',
      readTime: '3 min read',
      quote: '"The best green cleaners work as well as traditional chemicals — without the harmful residues."',
      article: `Walk down any cleaning aisle and you will see "natural," "green," "eco-friendly," and "biodegradable" plastered across dozens of products. But these terms are largely unregulated in Australia, which means manufacturers can use them liberally without meeting any specific standards.

True eco-friendly cleaning products are formulated with plant-derived ingredients that break down safely in the environment, without the toxic chemicals found in conventional cleaners. They should be free from phosphates, chlorine, artificial fragrances, and volatile organic compounds (VOCs) that can trigger respiratory issues and skin irritation.

How to Spot Greenwashing

Greenwashing — the practice of making misleading environmental claims — is rampant in the cleaning industry. Here are the warning signs:

• Vague claims like "natural" or "green" without third-party certification
• Hidden ingredients behind "proprietary formula" labels
• Overly floral or citrus scents masking harsh chemicals
• Products that claim to be eco-friendly but come in non-recyclable packaging
• No transparency about ingredient sourcing or manufacturing processes

Certifications to Trust

Look for recognised Australian and international certifications when choosing green cleaning products. Good Environmental Choice Australia (GECA), Environmental Choice New Zealand, and international standards like EU Ecolabel indicate genuine commitment to environmental standards.

At Three Leaves Cleaning, we only use products that meet strict environmental and safety criteria. Our clients — especially those in healthcare, childcare, and food service — trust us because they know we prioritise the health of their people and the planet.

Do Green Products Actually Work?

This is the most common question we hear, and the answer is a resounding yes. Modern eco-friendly cleaning products are formulated with advanced plant-based surfactants and natural disinfectants that are just as effective as their chemical counterparts — often more so, because they do not leave behind residues that attract dirt and grime.

The key is proper application and technique, which is why professional training matters. A well-trained cleaner with the right eco-friendly products will always outperform an untrained person with harsh chemicals.`,
    },
    {
      category: 'Office Tips',
      title: 'How to Keep Your Office Cleaner Between Professional Visits',
      desc: 'Simple daily habits your team can adopt to maintain a spotless workspace all week long. Small changes, big difference.',
      readTime: '5 min read',
      quote: '"Prevention is always easier than correction — a few minutes daily saves hours monthly."',
      article: `The foundation of a clean office is a clean desk policy. Encourage employees to clear their desks at the end of each day — file away papers, wipe down surfaces, and store personal items in designated areas. This simple habit prevents clutter from accumulating and makes your professional cleaning service more effective.

Daily Habits That Make a Big Difference

Between your scheduled professional cleans, these small daily actions keep your office looking and feeling fresh:

• Wipe down shared surfaces (kitchen benches, meeting tables, reception desks) with antibacterial wipes
• Empty bins daily — do not let them overflow
• Keep a microfibre cloth at each desk for quick screen and keyboard cleaning
• Encourage eating in designated areas only to prevent crumbs and stains
• Run the dishwasher or wash mugs at the end of each day
• Spot-clean spills immediately before they set

The Kitchen: Your Office Cleaning Battleground

The office kitchen is typically the first place to get messy and the last place to get cleaned. Implement a "clean as you go" rule and assign weekly kitchen duty on a rotating basis. Stock the kitchen with eco-friendly cleaning spray, sponges, and paper towels so there are no excuses.

Bathroom Etiquette Matters

Office bathrooms reflect on your entire business. Place signage encouraging proper hygiene, ensure soap dispensers are always full, and keep toilet paper and hand towels well-stocked. If you notice a maintenance issue, report it immediately.

Make It a Team Effort

The most effective office cleaning cultures come from the top. When managers and leaders model good habits, employees follow. Consider a brief "end of day tidy up" ritual — just five minutes for everyone to reset their space before heading home.

Remember: your professional cleaning team handles the deep cleaning, sanitisation, and detail work that keeps your space truly healthy. But the daily habits of your team make their job easier and your office more pleasant for everyone who walks through the door.`,
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-teal-700/70 mb-3">From the Blog</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-teal-950 mb-4">
            Cleaning Insights
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => (
            <Dialog key={post.title}>
              <Card className="group border border-teal-100 hover:border-teal-300 hover:shadow-xl transition-all duration-300 bg-white overflow-hidden">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="secondary" className="bg-teal-50 text-teal-700 font-medium text-xs">
                      {post.category}
                    </Badge>
                    <span className="text-xs text-teal-800/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-teal-950 mb-3 group-hover:text-teal-700 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-teal-800/60 text-sm leading-relaxed mb-5">{post.desc}</p>
                  <blockquote className="border-l-2 border-teal-300 pl-4 italic text-teal-800/70 text-sm mb-5">
                    {post.quote}
                  </blockquote>
                  <DialogTrigger asChild>
                    <button className="text-teal-700 font-semibold text-sm flex items-center gap-1 group/btn cursor-pointer">
                      Read Article
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </DialogTrigger>
                </CardContent>
              </Card>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant="secondary" className="bg-teal-50 text-teal-700 font-medium text-xs">
                      {post.category}
                    </Badge>
                    <span className="text-xs text-teal-800/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <DialogTitle className="text-2xl font-bold text-teal-950 leading-snug">
                    {post.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="mt-4 text-teal-800/70 leading-relaxed whitespace-pre-line text-sm">
                  {post.article}
                </div>
              </DialogContent>
            </Dialog>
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
              Ready for a Cleaner Space?
            </h2>
            <p className="text-teal-100/80 text-lg leading-relaxed mb-10">
              Tell us about your space and we will send you a free, no-obligation quote within 24 hours.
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
                  <p className="font-semibold">Servicing all of Sydney &amp; Surrounds</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-teal-700 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-teal-300" />
                </div>
                <div>
                  <p className="text-xs text-teal-300/60 uppercase tracking-wide">Hours</p>
                  <p className="font-semibold">Mon–Fri: 7am–6pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <Card className="bg-white text-teal-900 border-0 shadow-2xl">
            <CardContent className="p-6 lg:p-8">
              <form className="space-y-4" name="contact" method="POST" action="/" data-netlify="true">
                <input type="hidden" name="form-name" value="contact" />
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Your Name</label>
                  <Input name="name" placeholder="John Smith" className="rounded-lg border-teal-200" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-teal-900 mb-2 block">Email</label>
                    <Input name="email" type="email" placeholder="john@company.com" className="rounded-lg border-teal-200" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-teal-900 mb-2 block">Phone</label>
                    <Input name="phone" placeholder="0412 345 678" className="rounded-lg border-teal-200" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Service</label>
                  <select name="service" className="w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                    <option value="">Select a service</option>
                    <option value="office">Office Cleaning</option>
                    <option value="retail">Retail &amp; Hospitality</option>
                    <option value="strata">Strata &amp; Common Areas</option>
                    <option value="deep">Deep Cleaning</option>
                    <option value="carpet">Carpet &amp; Floor Care</option>
                    <option value="disinfect">Disinfection Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-teal-900 mb-2 block">Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your space and requirements..."
                    rows={4}
                    className="rounded-lg border-teal-200 resize-none"
                  />
                </div>
                <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full font-medium py-6">
                  <SendIcon className="w-4 h-4 mr-2" />
                  Send Message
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
              Fresh Spaces, Naturally Clean. Professional eco-friendly cleaning services across Sydney.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Services', 'Pricing', 'Gallery', 'FAQ', 'Contact'].map((link) => (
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
              {['Office Cleaning', 'Retail Cleaning', 'Strata Cleaning', 'Deep Cleaning', 'Carpet Care', 'Disinfection'].map((s) => (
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
                Mon–Fri: 7am–6pm
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; 2026 Three Leaves Cleaning. All rights reserved.</p>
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
export default function CommercialPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustSection />
      <ServicesSection />
      <HowItWorksSection />
      <GallerySection />
      <PricingSection />
      <CostCalculator />
      <FAQSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
