import { useState } from 'react';
import { MoodLog, MoodType } from '../types';
import { ChevronLeft, ChevronRight, Lightbulb, Bedtime } from './Icons';

interface HistoryScreenProps {
  moodLogs: MoodLog[];
}

export default function HistoryScreen({ moodLogs }: HistoryScreenProps) {
  // Safe date state triggers
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // June (5, 0-indexed)
  const [selectedDay, setSelectedDay] = useState<number | null>(7); // Highlight default matching image

  const MONTH_NAMES = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const DAYS_OF_WEEK = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  // Calculate days in month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // First day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDay(null);
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);

  // Map mood types to matching colors
  const getMoodColorClass = (mood: MoodType) => {
    switch (mood) {
      case 'excited': return 'bg-emerald-500'; // Tenang / damai
      case 'senang': return 'bg-primary'; // Senang
      case 'biasa': return 'bg-slate-400'; // Netral
      case 'sedih': return 'bg-red-500'; // Cemas
      default: return 'bg-slate-200';
    }
  };

  // Helper matching state logs
  const getMoodForDate = (day: number): MoodType | null => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const log = moodLogs.find((l) => l.date === dateStr);
    return log ? log.mood : null;
  };

  // Simulated typical logs for standard high-fidelity UI demonstration
  const getSimulatedMood = (day: number): MoodType | null => {
    // Return mock moods to fill the calendar elegantly exactly like the screenshots
    const staticMoods: { [key: number]: MoodType } = {
      1: 'excited', // Tenang (green)
      2: 'senang',  // Senang (primary)
      3: 'excited', // Tenang
      4: 'biasa',   // Netral
      5: 'excited', // Tenang
      6: 'senang',  // Senang
      7: 'excited', // Tenang
      8: 'excited', // Tenang
      9: 'sedih',   // Cemas (red)
      10: 'excited',
      11: 'excited',
      12: 'senang',
      13: 'excited',
      14: 'excited',
    };
    return getMoodForDate(day) || staticMoods[day] || null;
  };

  // Calendar render loops
  const renderCalendarCells = () => {
    const cells = [];
    
    // Previous month empty pads
    for (let i = firstDayIndex; i > 0; i--) {
      cells.push(
        <div key={`empty-${i}`} className="h-12 flex items-center justify-center relative opacity-20">
          <span className="text-xs text-slate-300">26</span>
        </div>
      );
    }

    // Active month days
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === selectedDay;
      const mood = getSimulatedMood(day);

      cells.push(
        <button
          key={`day-${day}`}
          onClick={() => setSelectedDay(day)}
          className={`h-12 flex flex-col items-center justify-center relative rounded-xl transition-all ${
            isToday ? 'bg-primary/10 border border-primary/20 scale-105' : 'hover:bg-primary/5'
          } cursor-pointer`}
        >
          <span className={`text-xs font-bold ${isToday ? 'text-primary' : 'text-slate-800'}`}>
            {day}
          </span>
          {mood && (
            <div className={`w-1.5 h-1.5 rounded-full mt-1 ${getMoodColorClass(mood)}`} />
          )}
        </button>
      );
    }

    return cells;
  };

  // Weekly summary bar weights
  const BAR_DATA = [
    { label: 'S', value: '45%' },
    { label: 'S', value: '30%' },
    { label: 'R', value: '65%' },
    { label: 'K', value: '95%' },
    { label: 'J', value: '75%' },
    { label: 'S', value: '80%' },
    { label: 'M', value: '90%' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Page Title */}
      <div className="mb-lg mt-2">
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight mb-1">Jejak Ketenangan</h2>
        <p className="text-slate-500 text-sm">Melihat kembali perjalanan emosional Anda bulan ini.</p>
      </div>

      {/* Monthly Interactive Calendar Card */}
      <div className="glass-card rounded-[2rem] p-5 shadow-sm mb-lg">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-extrabold text-slate-800">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handlePrevMonth}
              className="w-8 h-8 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-full hover:bg-slate-100 text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 cursor-pointer" />
            </button>
            <button
              onClick={handleNextMonth}
              className="w-8 h-8 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-full hover:bg-slate-100 text-primary transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 cursor-pointer" />
            </button>
          </div>
        </div>

        {/* Days labels */}
        <div className="grid grid-cols-7 text-center mb-2">
          {DAYS_OF_WEEK.map((day) => (
            <span key={day} className="text-[10px] uppercase font-bold text-slate-400 py-1">
              {day}
            </span>
          ))}
        </div>

        {/* Calendar days grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {renderCalendarCells()}
        </div>

        {/* Mood Legend mapping matching color values */}
        <div className="flex justify-center gap-4 flex-wrap mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Tenang</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span>Senang</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            <span>Netral</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span>Cemas</span>
          </div>
        </div>
      </div>

      {/* Weekly Progress Analyzer Card */}
      <div className="glass-card rounded-[2rem] p-6 shadow-sm border-l-4 border-emerald-600 mb-lg">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold text-emerald-700 tracking-wider block mb-1">
              RINGKASAN MINGGUAN
            </span>
            <h4 className="text-lg font-extrabold text-slate-800 leading-tight">
              Mood Anda minggu ini: 80% Positif
            </h4>
            <p className="text-xs text-slate-500 mt-2">
              Peningkatan 15% dari minggu lalu. Anda tampak lebih konsisten dengan rutinitas pagi.
            </p>
          </div>
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-800">
            <span className="text-xl">✨</span>
          </div>
        </div>

        {/* Dynamic bar charts */}
        <div className="mt-6 flex items-end justify-between h-20 gap-3 px-2">
          {BAR_DATA.map((bar, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
              <div className="w-full bg-slate-100 rounded-t-lg h-20 flex items-end overflow-hidden">
                <div
                  className="w-full bg-primary rounded-t-lg transition-all duration-1000 ease-out"
                  style={{ height: bar.value }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Insights Section */}
      <div className="space-y-3">
        <h4 className="text-base font-extrabold text-slate-800 px-1">Wawasan Menarik</h4>
        
        <div className="bg-primary-container/10 p-4 rounded-2xl flex items-center gap-4 border border-primary/5 shadow-sm">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary">
            <Lightbulb className="w-5 h-5 stroke-[2.5px]" />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Anda cenderung merasa paling tenang setelah sesi <span className="font-bold text-primary">Meditasi Mandiri</span> di sore hari.
          </p>
        </div>

        <div className="bg-primary-container/10 p-4 rounded-2xl flex items-center gap-4 border border-primary/5 shadow-sm">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-secondary">
            <Bedtime className="w-5 h-5 stroke-[2.5px]" />
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Tidur Anda lebih berkualitas di hari-hari dengan mood positif.
          </p>
        </div>
      </div>
    </div>
  );
}
