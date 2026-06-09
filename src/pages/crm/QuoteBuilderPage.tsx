import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ArrowLeft, Plus, Trash2, Save, FileText, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/providers/trpc';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export default function QuoteBuilderPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const contactId = Number(searchParams.get('contactId')) || 0;

  const { data: contact } = trpc.crm.contact.get.useQuery(
    { id: contactId },
    { enabled: contactId > 0 }
  );

  const [serviceType, setServiceType] = useState('');
  const [frequency, setFrequency] = useState('One-off');
  const [squareMeters, setSquareMeters] = useState('');
  const [hourlyRate, setHourlyRate] = useState('55');
  const [estimatedHours, setEstimatedHours] = useState('3');
  const [notes, setNotes] = useState('');
  const [validDays, setValidDays] = useState('30');
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: '1', description: '', quantity: 1, unitPrice: 0 },
  ]);

  const createQuote = trpc.crm.quote.create.useMutation({
    onSuccess: () => {
      navigate('/crm/quotes');
    },
  });

  const addLineItem = () => {
    setLineItems([...lineItems, { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0 }]);
  };

  const removeLineItem = (id: string) => {
    if (lineItems.length <= 1) return;
    setLineItems(lineItems.filter((item) => item.id !== id));
  };

  const updateLineItem = (id: string, field: keyof LineItem, value: string | number) => {
    setLineItems(lineItems.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const gst = subtotal * 0.1;
  const total = subtotal + gst;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceType || !contactId) return;

    createQuote.mutate({
      contactId,
      serviceType,
      frequency,
      squareMeters: squareMeters ? Number(squareMeters) : undefined,
      hourlyRate: Number(hourlyRate),
      estimatedHours: Number(estimatedHours),
      totalAmount: total,
      notes,
      validUntil: new Date(Date.now() + Number(validDays) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/crm/quotes')} className="text-teal-700">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
      </div>

      <div>
        <h1 className="text-3xl font-bold text-teal-950">Quote Builder</h1>
        <p className="text-teal-700/50 mt-1">
          {contact ? `For: ${contact.name} ${contact.businessName ? `(${contact.businessName})` : ''}` : 'Create a new quote'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Details */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-teal-950 flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-600" /> Service Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Service Type *</Label>
                <Input
                  required
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="rounded-lg border-teal-200"
                  placeholder="e.g. Office Cleaning, End of Lease..."
                />
              </div>
              <div className="space-y-2">
                <Label>Frequency</Label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full rounded-lg border border-teal-200 bg-white px-3 py-2 text-sm"
                >
                  <option>One-off</option>
                  <option>Weekly</option>
                  <option>Fortnightly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Square Metres</Label>
                <Input
                  type="number"
                  value={squareMeters}
                  onChange={(e) => setSquareMeters(e.target.value)}
                  className="rounded-lg border-teal-200"
                  placeholder="200"
                />
              </div>
              <div className="space-y-2">
                <Label>Hourly Rate ($)</Label>
                <Input
                  type="number"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  className="rounded-lg border-teal-200"
                />
              </div>
              <div className="space-y-2">
                <Label>Est. Hours</Label>
                <Input
                  type="number"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(e.target.value)}
                  className="rounded-lg border-teal-200"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Valid For (days)</Label>
                <Input
                  type="number"
                  value={validDays}
                  onChange={(e) => setValidDays(e.target.value)}
                  className="rounded-lg border-teal-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="rounded-lg border-teal-200 resize-none"
                rows={3}
                placeholder="Any special requirements, access details, etc."
              />
            </div>
          </CardContent>
        </Card>

        {/* Line Items */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-teal-950 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-teal-600" /> Line Items
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {lineItems.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-3 items-end">
                <div className="col-span-5">
                  <Label className="text-xs">Description</Label>
                  <Input
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="rounded-lg border-teal-200 text-sm"
                    placeholder="e.g. General office cleaning"
                  />
                </div>
                <div className="col-span-2">
                  <Label className="text-xs">Qty</Label>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(item.id, 'quantity', Number(e.target.value))}
                    className="rounded-lg border-teal-200 text-sm"
                  />
                </div>
                <div className="col-span-3">
                  <Label className="text-xs">Unit Price ($)</Label>
                  <Input
                    type="number"
                    value={item.unitPrice}
                    onChange={(e) => updateLineItem(item.id, 'unitPrice', Number(e.target.value))}
                    className="rounded-lg border-teal-200 text-sm"
                  />
                </div>
                <div className="col-span-2 flex items-center gap-2">
                  <span className="text-sm font-medium text-teal-700">${(item.quantity * item.unitPrice).toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={() => removeLineItem(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <Button type="button" variant="outline" onClick={addLineItem} className="rounded-lg border-teal-200 text-teal-700 hover:bg-teal-50">
              <Plus className="w-4 h-4 mr-1" /> Add Line Item
            </Button>

            {/* Totals */}
            <div className="border-t border-teal-100 pt-4 mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-teal-700/60">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-teal-700/60">GST (10%)</span>
                <span className="font-medium">${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-teal-900 pt-2 border-t border-teal-100">
                <span>Total (inc GST)</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate('/crm/quotes')} className="rounded-full border-teal-200">
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8"
            disabled={createQuote.isPending || !serviceType || !contactId}
          >
            <Save className="w-4 h-4 mr-2" />
            {createQuote.isPending ? 'Saving...' : 'Save Quote'}
          </Button>
        </div>
      </form>
    </div>
  );
}
