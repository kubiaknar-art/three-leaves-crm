import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/providers/trpc';

export default function ContactFormPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'commercial' as 'residential' | 'commercial',
    suburb: '',
    address: '',
    businessName: '',
    industry: '',
    source: '',
    notes: '',
  });

  const createContact = trpc.crm.contact.create.useMutation({
    onSuccess: () => navigate('/crm/contacts'),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    createContact.mutate(form);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/crm/contacts')} className="text-teal-700">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-teal-950">Add New Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border-teal-200" placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as 'residential' | 'commercial' })}
                  className="w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="commercial">Commercial</option>
                  <option value="residential">Residential</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-lg border-teal-200" placeholder="0435 357 254" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border-teal-200" placeholder="john@company.com" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Suburb</Label>
                <Input value={form.suburb} onChange={(e) => setForm({ ...form, suburb: e.target.value })} className="rounded-lg border-teal-200" placeholder="Parramatta" />
              </div>
              <div className="space-y-2">
                <Label>Business Name</Label>
                <Input value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="rounded-lg border-teal-200" placeholder="Anytime Fitness Chullora" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Industry</Label>
                <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="rounded-lg border-teal-200" placeholder="Gym, Medical, Retail..." />
              </div>
              <div className="space-y-2">
                <Label>Source</Label>
                <Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className="rounded-lg border-teal-200" placeholder="Cold email, Referral, Walk-in..." />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Address</Label>
              <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="rounded-lg border-teal-200" placeholder="Full address" />
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="rounded-lg border-teal-200 resize-none"
                rows={3}
                placeholder="Any details about this contact..."
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8"
                disabled={createContact.isPending}
              >
                <Save className="w-4 h-4 mr-2" />
                {createContact.isPending ? 'Saving...' : 'Save Contact'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
