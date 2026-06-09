import { Link } from 'react-router';
import { Users, FileText, ClipboardList, DollarSign, Phone, MapPin, Calendar, ArrowRight, Target, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { trpc } from '@/providers/trpc';

export default function DashboardPage() {
  const { data: stats, isLoading } = trpc.crm.dashboard.stats.useQuery();

  const statCards = [
    { label: 'Total Contacts', value: stats?.totalContacts ?? 0, icon: Users, color: 'text-teal-700', bg: 'bg-teal-50' },
    { label: 'Quotes Sent', value: stats?.totalQuotes ?? 0, icon: FileText, color: 'text-amber-700', bg: 'bg-amber-50' },
    { label: 'Pending Tasks', value: stats?.pendingTasks ?? 0, icon: ClipboardList, color: 'text-red-700', bg: 'bg-red-50' },
    { label: 'Won Deals', value: stats?.wonDeals ?? 0, icon: Award, color: 'text-emerald-700', bg: 'bg-emerald-50' },
  ];

  const statusColors: Record<string, string> = {
    new: 'bg-slate-100 text-slate-700',
    contacted: 'bg-blue-100 text-blue-700',
    quoted: 'bg-amber-100 text-amber-700',
    negotiating: 'bg-purple-100 text-purple-700',
    won: 'bg-emerald-100 text-emerald-700',
    lost: 'bg-red-100 text-red-700',
    on_hold: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-teal-950">Dashboard</h1>
          <p className="text-teal-700/50 mt-1">Your cleaning business at a glance</p>
        </div>
        <Button asChild className="bg-teal-700 hover:bg-teal-800 text-white rounded-full">
          <Link to="/crm/contacts/new">+ Add Contact</Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-teal-700/50">{stat.label}</p>
                  <p className="text-3xl font-bold text-teal-950 mt-1">
                    {isLoading ? '...' : stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Card */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-teal-700 to-teal-800 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Revenue (Won Deals)</p>
              <p className="text-4xl font-bold mt-1">
                {isLoading ? '...' : `$${(stats?.totalRevenue ?? 0).toLocaleString('en-AU')}`}
              </p>
              <p className="text-white/40 text-sm mt-1">From accepted quotes</p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-teal-300" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pipeline */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-teal-950 flex items-center gap-2">
              <Target className="w-5 h-5 text-teal-600" /> Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-sm text-teal-700/40 py-4 text-center">Loading...</p>
            ) : stats?.pipeline.length === 0 ? (
              <div className="text-center py-8">
                <Target className="w-10 h-10 text-teal-200 mx-auto mb-3" />
                <p className="text-sm text-teal-700/40">No pipeline data yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.pipeline.map((p) => (
                  <div key={p.status} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-teal-900 capitalize">{p.status.replace('_', ' ')}</span>
                        <span className="text-sm font-semibold text-teal-700">{p.count}</span>
                      </div>
                      <div className="w-full bg-teal-100 rounded-full h-2">
                        <div
                          className="bg-teal-600 h-2 rounded-full transition-all"
                          style={{ width: `${Math.min((p.count / (stats?.totalContacts || 1)) * 100 * 4, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-teal-950">Recent Contacts</CardTitle>
              <Link to="/crm/contacts" className="text-sm text-teal-700 hover:text-teal-800 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-sm text-teal-700/40 py-4 text-center">Loading...</p>
            ) : stats?.recentContacts.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-10 h-10 text-teal-200 mx-auto mb-3" />
                <p className="text-sm text-teal-700/40">No contacts yet</p>
                <p className="text-xs text-teal-700/30 mt-1">Add your first lead to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.recentContacts.map((contact) => (
                  <Link
                    key={contact.id}
                    to={`/crm/contacts/${contact.id}`}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-teal-50 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-semibold text-sm flex-shrink-0">
                      {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-teal-900 truncate">{contact.name}</p>
                      <div className="flex items-center gap-2 text-xs text-teal-700/50">
                        {contact.suburb && <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" />{contact.suburb}</span>}
                        {contact.phone && <span className="flex items-center gap-0.5"><Phone className="w-3 h-3" />{contact.phone}</span>}
                      </div>
                    </div>
                    <Badge className={`${statusColors[contact.status] || 'bg-gray-100'} text-xs`}>
                      {contact.status}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-teal-950">Upcoming Tasks</CardTitle>
              <Link to="/crm/tasks" className="text-sm text-teal-700 hover:text-teal-800 flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-sm text-teal-700/40 py-4 text-center">Loading...</p>
            ) : stats?.pendingTasksList.length === 0 ? (
              <div className="text-center py-8">
                <ClipboardList className="w-10 h-10 text-teal-200 mx-auto mb-3" />
                <p className="text-sm text-teal-700/40">No pending tasks</p>
                <p className="text-xs text-teal-700/30 mt-1">You're all caught up</p>
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.pendingTasksList.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-teal-50 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-teal-900">{task.description}</p>
                      <p className="text-xs text-teal-700/50 mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Due {new Date(task.dueDate).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
