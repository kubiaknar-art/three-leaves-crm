import { useState } from 'react';
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight, Building2, Home } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function JobsPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // June 2026

  // Mock jobs data (will be replaced with real jobs table)
  const mockJobs = [
    { date: '2026-06-03', contactId: 1, name: 'Anytime Fitness Chullora', type: 'commercial', time: '6:00 PM', status: 'scheduled' },
    { date: '2026-06-05', contactId: 2, name: 'Jessica & Mark T.', type: 'residential', time: '9:00 AM', status: 'scheduled' },
    { date: '2026-06-08', contactId: 3, name: 'Dr. Smith Medical', type: 'commercial', time: '7:00 PM', status: 'scheduled' },
    { date: '2026-06-10', contactId: 4, name: 'Anytime Fitness Bankstown', type: 'commercial', time: '6:30 PM', status: 'scheduled' },
    { date: '2026-06-12', contactId: 5, name: 'Henderson Family', type: 'residential', time: '10:00 AM', status: 'scheduled' },
    { date: '2026-06-15', contactId: 6, name: 'Snap Fitness Campbelltown', type: 'commercial', time: '8:00 PM', status: 'scheduled' },
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getJobsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return mockJobs.filter(j => j.date === dateStr);
  };

  const today = new Date();
  const isToday = (day: number) => 
    today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-teal-950">Schedule</h1>
          <p className="text-teal-700/50 mt-1">Your cleaning calendar</p>
        </div>
        <Button className="bg-teal-700 hover:bg-teal-800 text-white rounded-full">
          <Plus className="w-4 h-4 mr-1" /> Add Job
        </Button>
      </div>

      {/* Calendar Card */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-teal-50 text-teal-700">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-teal-950">{MONTHS[month]} {year}</h2>
            <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-teal-50 text-teal-700">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS.map(day => (
              <div key={day} className="text-center text-xs font-semibold text-teal-700/40 py-2 uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before the 1st */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayJobs = getJobsForDate(day);
              const todayClass = isToday(day) ? 'ring-2 ring-teal-500 ring-offset-1' : '';
              
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-lg border border-teal-100 p-2 flex flex-col gap-1 hover:bg-teal-50 transition-colors cursor-pointer ${todayClass}`}
                >
                  <span className={`text-sm font-medium ${isToday(day) ? 'text-teal-700' : 'text-teal-900'}`}>
                    {day}
                  </span>
                  {dayJobs.map((job, j) => (
                    <div
                      key={j}
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium truncate ${
                        job.type === 'commercial' 
                          ? 'bg-teal-100 text-teal-800' 
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {job.time} {job.name.substring(0, 12)}...
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Jobs List */}
      <div>
        <h2 className="text-lg font-bold text-teal-950 mb-4">Upcoming Jobs</h2>
        <div className="space-y-2">
          {mockJobs.map((job, i) => (
            <Card key={i} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    job.type === 'commercial' ? 'bg-teal-100 text-teal-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {job.type === 'commercial' ? <Building2 className="w-5 h-5" /> : <Home className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-teal-950 text-sm">{job.name}</p>
                    <div className="flex items-center gap-4 mt-0.5 text-xs text-teal-700/50">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />
                        {new Date(job.date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                      </span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.time}</span>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-700 text-xs capitalize">{job.status}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
