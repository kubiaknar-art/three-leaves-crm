import { FileText, Download, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const quotes = [
  {
    id: 1,
    service: 'Weekly Office Cleaning',
    date: '15 May 2026',
    amount: 660,
    frequency: 'Weekly',
    hours: 3,
    status: 'accepted',
  },
  {
    id: 2,
    service: 'Deep Clean',
    date: '1 Jun 2026',
    amount: 450,
    frequency: 'One-off',
    hours: 6,
    status: 'pending',
  },
];

const statusConfig: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
  accepted: { label: 'Accepted', className: 'bg-emerald-100 text-emerald-700', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  pending: { label: 'Pending', className: 'bg-amber-100 text-amber-700', icon: <Clock className="w-3.5 h-3.5" /> },
};

export default function PortalQuotesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-teal-950">My Quotes</h1>
        <p className="text-teal-600/50 text-sm mt-1">View and download your quotes</p>
      </div>

      <div className="space-y-3">
        {quotes.map((quote) => {
          const status = statusConfig[quote.status];
          return (
            <Card key={quote.id} className="border-0 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-teal-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-teal-950">{quote.service}</p>
                      <div className="flex items-center gap-3 text-xs text-teal-600/50 mt-0.5">
                        <span>{quote.frequency}</span>
                        <span>{quote.hours} hrs</span>
                        <span>Issued {quote.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-teal-900">${quote.amount.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={`${status.className} text-xs flex items-center gap-1`}>
                        {status.icon}
                        {status.label}
                      </Badge>
                      <Button size="sm" variant="outline" className="rounded-lg border-teal-200 text-teal-600 h-7 px-2">
                        <Download className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="bg-teal-50 rounded-xl p-4 text-center">
        <p className="text-sm text-teal-700">
          Need a new quote?{' '}
          <a href="tel:0435357254" className="font-medium underline">
            Call Chris on 0435 357 254
          </a>
        </p>
      </div>
    </div>
  );
}
