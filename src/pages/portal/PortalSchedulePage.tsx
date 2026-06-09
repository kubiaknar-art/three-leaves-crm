import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Check, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

// Mock scheduled cleans
const scheduledCleans: Record<string, string> = {
  '10': '6:00 PM',
  '17': '6:00 PM',
  '24': '6:00 PM',
};

const availableSlots = [
  '6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM',
  '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM',
];

export default function PortalSchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // June 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const today = 3; // Mock: today is June 3

  const handleBook = () => {
    if (selectedDay && selectedSlot) {
      setBooked(true);
      setTimeout(() => {
        setBooked(false);
        setSelectedDay(null);
        setSelectedSlot(null);
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-teal-950">Book a Clean</h1>
        <p className="text-teal-600/50 text-sm mt-1">Select a date and time for your next clean</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Calendar */}
        <Card className="border-0 shadow-sm lg:col-span-3">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="p-2 hover:bg-teal-50 rounded-lg transition-colors">
                <ChevronLeft className="w-5 h-5 text-teal-600" />
              </button>
              <h2 className="font-semibold text-teal-950">{MONTHS[month]} {year}</h2>
              <button onClick={nextMonth} className="p-2 hover:bg-teal-50 rounded-lg transition-colors">
                <ChevronRight className="w-5 h-5 text-teal-600" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-medium text-teal-400 py-2">{d}</div>
              ))}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isToday = day === today;
                const hasClean = scheduledCleans[String(day)];
                const isSelected = selectedDay === day;
                const isPast = day < today;

                return (
                  <button
                    key={day}
                    onClick={() => !isPast && setSelectedDay(day)}
                    disabled={isPast}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm transition-all ${
                      isSelected
                        ? 'bg-teal-700 text-white shadow-md'
                        : isToday
                        ? 'bg-teal-100 text-teal-800 font-bold'
                        : hasClean
                        ? 'bg-emerald-50 text-emerald-700'
                        : isPast
                        ? 'text-teal-200 cursor-not-allowed'
                        : 'hover:bg-teal-50 text-teal-700'
                    }`}
                  >
                    <span>{day}</span>
                    {hasClean && !isSelected && (
                      <span className="text-[8px] mt-0.5">{hasClean}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-4 mt-4 text-xs text-teal-600/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-700" /> Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-50 border border-emerald-300" /> Booked
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-100" /> Today
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Time Slots */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardContent className="p-5">
            {selectedDay ? (
              <>
                <h3 className="font-semibold text-teal-950 mb-1">
                  {selectedDay} {MONTHS[month]} {year}
                </h3>
                <p className="text-xs text-teal-600/50 mb-4">Select a time slot</p>

                <div className="grid grid-cols-2 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                        selectedSlot === slot
                          ? 'bg-teal-700 text-white shadow-md'
                          : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {slot}
                    </button>
                  ))}
                </div>

                {selectedSlot && (
                  <Button
                    onClick={handleBook}
                    className="w-full mt-4 bg-teal-700 hover:bg-teal-800 text-white rounded-full"
                  >
                    {booked ? (
                      <><Check className="w-4 h-4 mr-1" /> Request Sent</>
                    ) : (
                      'Request Booking'
                    )}
                  </Button>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <Calendar className="w-10 h-10 text-teal-200 mx-auto mb-3" />
                <p className="text-sm text-teal-600/40">Select a date to see available times</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


