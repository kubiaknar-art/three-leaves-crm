import { FileText, DollarSign, Download, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/providers/trpc';

const statusColors: Record<string, string> = {
  draft: 'bg-slate-100 text-slate-700',
  sent: 'bg-blue-100 text-blue-700',
  accepted: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
  expired: 'bg-gray-100 text-gray-700',
};

export default function QuotesPage() {
  const { data: allQuotes, isLoading } = trpc.crm.quote.list.useQuery();
  const generatePdf = trpc.quotePdf.generate.useMutation({
    onSuccess: (data) => {
      // Download the PDF
      const byteCharacters = atob(data.pdf);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = data.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-teal-950">Quotes</h1>
        <p className="text-teal-700/50 mt-1">{allQuotes?.length ?? 0} total quotes</p>
      </div>
      <div className="flex justify-end mb-4">
        <Button asChild className="bg-teal-700 hover:bg-teal-800 text-white rounded-full">
          <Link to="/crm/quotes/new"><Plus className="w-4 h-4 mr-1" /> Create Quote</Link>
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-teal-700/40 text-center py-12">Loading...</p>
      ) : allQuotes?.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="py-16 text-center">
            <FileText className="w-12 h-12 text-teal-200 mx-auto mb-4" />
            <p className="text-teal-700/50">No quotes yet</p>
            <p className="text-sm text-teal-700/30 mt-1">Create a quote from a contact&apos;s detail page</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {allQuotes?.map((quote) => (
            <Card key={quote.id} className="border-0 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-teal-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-teal-950">{quote.serviceType}</p>
                      <div className="flex items-center gap-3 text-xs text-teal-700/50 mt-0.5">
                        <span>{quote.frequency || 'One-off'}</span>
                        {quote.squareMeters && <span>{quote.squareMeters} sqm</span>}
                        {quote.estimatedHours && <span>{quote.estimatedHours} hrs</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <div>
                      <div className="flex items-center gap-1 text-lg font-bold text-teal-900">
                        <DollarSign className="w-5 h-5 text-teal-600" />
                        {quote.totalAmount || quote.hourlyRate || '-'}
                      </div>
                      <Badge className={`${statusColors[quote.status] || 'bg-gray-100'} text-xs mt-1 capitalize`}>
                        {quote.status}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-lg border-teal-200 text-teal-700 hover:bg-teal-50"
                      onClick={() => generatePdf.mutate({ quoteId: quote.id })}
                      disabled={generatePdf.isPending}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
