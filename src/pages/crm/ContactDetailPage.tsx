import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Phone, Mail, MapPin, Building2, Home, Calendar, MessageSquare, Send, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/providers/trpc';

const statusColors: Record<string, string> = {
  new: 'bg-slate-100 text-slate-700',
  contacted: 'bg-blue-100 text-blue-700',
  quoted: 'bg-amber-100 text-amber-700',
  negotiating: 'bg-purple-100 text-purple-700',
  won: 'bg-emerald-100 text-emerald-700',
  lost: 'bg-red-100 text-red-700',
  on_hold: 'bg-gray-100 text-gray-700',
};

const activityIcons: Record<string, string> = {
  call: '📞',
  email: '📧',
  visit: '🚶',
  sms: '💬',
  note: '📝',
  quote_sent: '📄',
  quote_accepted: '✅',
  quote_rejected: '❌',
};

export default function ContactDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const contactId = Number(id);

  const { data: contact } = trpc.crm.contact.get.useQuery({ id: contactId });
  const { data: activities } = trpc.crm.activity.list.useQuery({ contactId });
  const { data: quotes } = trpc.crm.quote.list.useQuery({ contactId });
  const utils = trpc.useUtils();

  const [noteContent, setNoteContent] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskDue, setTaskDue] = useState('');

  const addActivity = trpc.crm.activity.create.useMutation({
    onSuccess: () => { setNoteContent(''); utils.crm.activity.list.invalidate({ contactId }); },
  });

  const createTask = trpc.crm.task.create.useMutation({
    onSuccess: () => { setTaskDesc(''); setTaskDue(''); utils.crm.task.list.invalidate(); },
  });

  const createQuote = trpc.crm.quote.create.useMutation({
    onSuccess: () => utils.crm.quote.list.invalidate({ contactId }),
  });

  if (!contact) {
    return <div className="text-center py-12"><p className="text-teal-700/40">Contact not found</p></div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/crm/contacts')} className="text-teal-700">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back
        </Button>
      </div>

      {/* Contact Header */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-700 flex-shrink-0">
              {contact.type === 'commercial' ? <Building2 className="w-7 h-7" /> : <Home className="w-7 h-7" />}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-bold text-teal-950">{contact.name}</h1>
                <Badge className={`${statusColors[contact.status] || 'bg-gray-100'} capitalize`}>
                  {contact.status.replace('_', ' ')}
                </Badge>
              </div>
              {contact.businessName && <p className="text-teal-700/60 mt-0.5">{contact.businessName}</p>}
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-teal-700/60">
                {contact.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{contact.phone}</span>}
                {contact.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{contact.email}</span>}
                {contact.suburb && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{contact.suburb}</span>}
              </div>
              {contact.notes && (
                <p className="mt-3 text-sm text-teal-700/50 bg-teal-50 p-3 rounded-lg">{contact.notes}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Activity Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg text-teal-950 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-teal-600" /> Activity Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Quick add note */}
              <div className="flex gap-2 mb-6">
                <Textarea
                  placeholder="Add a note, call log, or update..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="rounded-lg border-teal-200 resize-none text-sm"
                  rows={2}
                />
                <Button
                  onClick={() => noteContent.trim() && addActivity.mutate({ contactId, type: 'note', content: noteContent })}
                  disabled={!noteContent.trim() || addActivity.isPending}
                  className="bg-teal-700 hover:bg-teal-800 text-white rounded-lg self-end"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {activities?.length === 0 ? (
                <p className="text-sm text-teal-700/30 text-center py-4">No activity yet. Add your first note above.</p>
              ) : (
                <div className="space-y-3">
                  {activities?.map((a) => (
                    <div key={a.id} className="flex gap-3 p-3 rounded-lg bg-[#f5f7f6]">
                      <span className="text-lg">{activityIcons[a.type] || '📝'}</span>
                      <div className="flex-1">
                        <p className="text-sm text-teal-900">{a.content}</p>
                        <p className="text-xs text-teal-700/40 mt-0.5">
                          {new Date(a.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Quick Quote */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-teal-950">Quick Quote</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full rounded-lg border-teal-200 text-teal-700 hover:bg-teal-50"
                onClick={() => createQuote.mutate({
                  contactId,
                  serviceType: contact.type === 'commercial' ? 'Office Cleaning' : 'Regular Home Clean',
                })}
              >
                <Plus className="w-4 h-4 mr-1" /> Create Quote
              </Button>
              {quotes && quotes.length > 0 && (
                <div className="space-y-2 mt-3">
                  {quotes.slice(0, 3).map((q) => (
                    <div key={q.id} className="text-xs p-2 rounded bg-teal-50">
                      <p className="font-medium text-teal-900">{q.serviceType}</p>
                      <p className="text-teal-700/50">{q.status} {q.totalAmount && `· $${q.totalAmount}`}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add Task */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-teal-950 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" /> Follow-up Task
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Input
                placeholder="What needs doing?"
                value={taskDesc}
                onChange={(e) => setTaskDesc(e.target.value)}
                className="rounded-lg border-teal-200 text-sm"
              />
              <Input
                type="date"
                value={taskDue}
                onChange={(e) => setTaskDue(e.target.value)}
                className="rounded-lg border-teal-200 text-sm"
              />
              <Button
                onClick={() => taskDesc && taskDue && createTask.mutate({ contactId, description: taskDesc, dueDate: taskDue })}
                disabled={!taskDesc || !taskDue}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-lg text-sm"
              >
                <Plus className="w-4 h-4 mr-1" /> Add Task
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
