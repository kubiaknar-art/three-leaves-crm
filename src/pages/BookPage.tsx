import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Leaf, Phone, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

export default function BookPage() {
  const [type, setType] = useState<'residential' | 'commercial'>('commercial');
  const [serviceType, setServiceType] = useState('Regular Cleaning');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f5f7f6]">
        <header className="bg-white border-b border-teal-100">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-teal-950">Three Leaves Cleaning</span>
            </Link>
          </div>
        </header>
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-teal-600" />
          </div>
          <h2 className="text-2xl font-bold text-teal-950 mb-3">Quote Request Sent!</h2>
          <p className="text-teal-700/70 mb-8">
            Thanks for reaching out. We'll get back to you within 24 hours with a free, no-obligation quote.
          </p>
          <div className="bg-white rounded-xl border border-teal-100 p-5 text-left mb-6">
            <h3 className="font-semibold text-teal-950 mb-3">What happens next?</h3>
            <ol className="space-y-2 text-sm text-teal-700/70">
              <li>1. We'll review your request</li>
              <li>2. Call you to discuss details</li>
              <li>3. Send a tailored quote</li>
            </ol>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-teal-700 text-white rounded-full font-medium hover:bg-teal-800 transition-colors"
            >
              Back to Home
            </Link>
            <a
              href="tel:0434571271"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-teal-200 text-teal-700 rounded-full font-medium hover:bg-teal-50 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7f6]">
      {/* Header */}
      <header className="bg-white border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-teal-950">Three Leaves Cleaning</span>
          </Link>
          <a href="tel:0434571271" className="flex items-center gap-1.5 text-sm text-teal-700 hover:text-teal-800">
            <Phone className="w-4 h-4" />
            0434 571 271
          </a>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-teal-950 mb-2">Get a Free Quote</h1>
          <p className="text-teal-700/60">Fill in the details below. We'll call you within 24 hours.</p>
        </div>

        <form name="quote-form" method="POST" action="/book" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="bg-white rounded-2xl border border-teal-100 p-6 sm:p-8">
          {/* Hidden fields for Netlify */}
          <input type="hidden" name="form-name" value="quote-form" />
          <div hidden>
            <input name="bot-field" />
          </div>

          {/* Type Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              type="button"
              onClick={() => setType('commercial')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${type === 'commercial' ? 'bg-teal-700 text-white' : 'bg-teal-50 text-teal-700 hover:bg-teal-100'}`}
            >
              Commercial
            </button>
            <button
              type="button"
              onClick={() => setType('residential')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${type === 'residential' ? 'bg-teal-700 text-white' : 'bg-teal-50 text-teal-700 hover:bg-teal-100'}`}
            >
              Residential
            </button>
          </div>
          <input type="hidden" name="type" value={type} />

          <div className="space-y-5">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-teal-950">Full Name *</Label>
              <Input id="name" name="name" required className="mt-1.5" placeholder="Your name" />
            </div>

            {/* Email + Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-teal-950">Email</Label>
                <Input id="email" name="email" type="email" className="mt-1.5" placeholder="you@email.com" />
              </div>
              <div>
                <Label htmlFor="phone" className="text-teal-950">Phone *</Label>
                <Input id="phone" name="phone" type="tel" required className="mt-1.5" placeholder="04XX XXX XXX" />
              </div>
            </div>

            {/* Suburb + Address */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="suburb" className="text-teal-950">Suburb *</Label>
                <Input id="suburb" name="suburb" required className="mt-1.5" placeholder="e.g. Parramatta" />
              </div>
              <div>
                <Label htmlFor="address" className="text-teal-950">Address</Label>
                <Input id="address" name="address" className="mt-1.5" placeholder="Street address" />
              </div>
            </div>

            {/* Business Name (conditional) */}
            {type === 'commercial' && (
              <div>
                <Label htmlFor="businessName" className="text-teal-950">Business Name</Label>
                <Input id="businessName" name="businessName" className="mt-1.5" placeholder="Your business name" />
              </div>
            )}

            {/* Service Type */}
            <div>
              <Label htmlFor="serviceType" className="text-teal-950">Service Type</Label>
              <select
                id="serviceType"
                name="serviceType"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full mt-1.5 rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                {type === 'commercial' ? (
                  <>
                    <option>Regular Office Cleaning</option>
                    <option>Deep Cleaning</option>
                    <option>End of Lease Cleaning</option>
                    <option>Carpet Cleaning</option>
                    <option>Window Cleaning</option>
                    <option>Strata Cleaning</option>
                    <option>Retail Cleaning</option>
                    <option>Medical Centre Cleaning</option>
                    <option>Gym/Fitness Cleaning</option>
                    <option>Post-Construction Cleaning</option>
                  </>
                ) : (
                  <>
                    <option>Regular Home Cleaning</option>
                    <option>Deep Cleaning</option>
                    <option>End of Lease Cleaning</option>
                    <option>Spring Cleaning</option>
                    <option>Move-in Cleaning</option>
                    <option>One-off Cleaning</option>
                  </>
                )}
              </select>
            </div>

            {/* Frequency */}
            <div>
              <Label htmlFor="frequency" className="text-teal-950">Frequency</Label>
              <select id="frequency" name="frequency" className="w-full mt-1.5 rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Fortnightly</option>
                <option>Monthly</option>
                <option>One-off</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes" className="text-teal-950">Additional Notes</Label>
              <Textarea id="notes" name="notes" rows={3} className="mt-1.5" placeholder="Tell us about your space, square metres, specific requirements..." />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-full py-5 text-base font-semibold">
              Request Free Quote
            </Button>

            <p className="text-xs text-center text-teal-700/50">
              We respect your privacy. No spam, no obligation.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
