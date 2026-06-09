import { Calendar, Phone, MapPin, Star, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function PortalDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-teal-950">Welcome Back</h1>
        <p className="text-teal-600/50 text-sm mt-1">Your cleaning dashboard</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm bg-teal-700 text-white">
          <CardContent className="p-5">
            <p className="text-xs opacity-60">Next Clean</p>
            <p className="text-2xl font-bold mt-1">Tuesday</p>
            <p className="text-xs opacity-60 mt-0.5">10 June at 6:00 PM</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-xs text-teal-600/50">Service</p>
            <p className="text-lg font-bold text-teal-950 mt-1">Weekly Clean</p>
            <p className="text-xs text-teal-600/50 mt-0.5">Every Tuesday</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-xs text-teal-600/50">Your Cleaner</p>
            <p className="text-lg font-bold text-teal-950 mt-1">Chris</p>
            <p className="text-xs text-teal-600/50 mt-0.5">Assigned to you</p>
          </CardContent>
        </Card>
      </div>

      {/* Info */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <h3 className="font-semibold text-teal-950 mb-4">Your Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-teal-700/70">
                <Phone className="w-4 h-4 text-teal-400" />
                <span>0435 357 254</span>
              </div>
              <div className="flex items-center gap-3 text-teal-700/70">
                <MapPin className="w-4 h-4 text-teal-400" />
                <span>Parramatta, NSW</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <h3 className="font-semibold text-teal-950 mb-4">Trust & Quality</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-teal-700/70">
                <Shield className="w-4 h-4 text-teal-400" />
                <span>$10M Public Liability Insurance</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-teal-700/70">
                <Star className="w-4 h-4 text-amber-400" />
                <span>Eco-friendly products</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Cleans */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <h3 className="font-semibold text-teal-950 mb-4">Upcoming Cleans</h3>
          <div className="space-y-2">
            {[
              { date: 'Tue, 10 Jun', time: '6:00 PM', status: 'scheduled' },
              { date: 'Tue, 17 Jun', time: '6:00 PM', status: 'scheduled' },
              { date: 'Tue, 24 Jun', time: '6:00 PM', status: 'scheduled' },
            ].map((clean) => (
              <div key={clean.date} className="flex items-center justify-between p-3 rounded-lg bg-[#f5f7f6]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-teal-700" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-teal-900">{clean.date}</p>
                    <p className="text-xs text-teal-600/50">{clean.time}</p>
                  </div>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 text-xs capitalize">{clean.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
