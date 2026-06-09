import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Plus, Phone, Mail, MapPin, Building2, Home } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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

export default function ContactsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const { data: contacts, isLoading } = trpc.crm.contact.list.useQuery({});

  const filtered = contacts?.filter((c) => {
    const matchesSearch = !search || 
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.suburb?.toLowerCase().includes(search.toLowerCase()) ||
      c.businessName?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || c.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-teal-950">Contacts</h1>
          <p className="text-teal-700/50 mt-1">{contacts?.length ?? 0} total contacts</p>
        </div>
        <Button asChild className="bg-teal-700 hover:bg-teal-800 text-white rounded-full">
          <Link to="/crm/contacts/new"><Plus className="w-4 h-4 mr-1" /> Add Contact</Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400" />
          <Input
            placeholder="Search by name, email, suburb..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 rounded-lg border-teal-200"
          />
        </div>
        <div className="flex gap-2">
          {[{ key: 'all', label: 'All' }, { key: 'residential', label: 'Residential' }, { key: 'commercial', label: 'Commercial' }].map((t) => (
            <button
              key={t.key}
              onClick={() => setTypeFilter(t.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                typeFilter === t.key ? 'bg-teal-700 text-white' : 'bg-white text-teal-700 border border-teal-200 hover:bg-teal-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contact List */}
      {isLoading ? (
        <div className="text-center py-12"><p className="text-teal-700/40">Loading contacts...</p></div>
      ) : filtered?.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="py-16 text-center">
            <Search className="w-12 h-12 text-teal-200 mx-auto mb-4" />
            <p className="text-teal-700/50">No contacts found</p>
            <p className="text-sm text-teal-700/30 mt-1">Try adjusting your search or filters</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered?.map((contact) => (
            <Link
              key={contact.id}
              to={`/crm/contacts/${contact.id}`}
              className="block bg-white rounded-xl p-4 hover:shadow-md transition-all border border-transparent hover:border-teal-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold text-sm flex-shrink-0">
                  {contact.type === 'commercial' ? <Building2 className="w-5 h-5" /> : <Home className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-teal-950">{contact.name}</p>
                    {contact.businessName && (
                      <span className="text-xs text-teal-700/50">@ {contact.businessName}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-xs text-teal-700/50">
                    {contact.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{contact.phone}</span>}
                    {contact.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{contact.email}</span>}
                    {contact.suburb && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{contact.suburb}</span>}
                  </div>
                </div>
                <Badge className={`${statusColors[contact.status] || 'bg-gray-100'} text-xs capitalize`}>
                  {contact.status.replace('_', ' ')}
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
