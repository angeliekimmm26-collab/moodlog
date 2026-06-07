import { useState } from 'react';
import { MoodType, DailyRitual } from '../types';
import { Bedtime, SelfImprovement, EditNote, PlusIcon } from './Icons';

interface HomeScreenProps {
  userName: string;
  rituals: DailyRitual[];
  streak: number;
  onSelectMood: (mood: MoodType, note?: string) => void;
  onToggleRitual: (id: string) => void;
  onAddJournal: (text: string) => void;
  onOpenSelfCareTab: () => void;
}

export default function HomeScreen({
  userName,
  rituals,
  streak,
  onSelectMood,
  onToggleRitual,
  onAddJournal,
  onOpenSelfCareTab
}: HomeScreenProps) {
  const [selectedLocalMood, setSelectedLocalMood] = useState<MoodType | null>(null);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [journalContent, setJournalContent] = useState('');
  const [journalMood, setJournalMood] = useState<MoodType>('senang');

  // Completed task ratio calculation
  const completedCount = rituals.filter((r) => r.completed).length;
  const totalCount = rituals.length;

  const handleMoodClick = (mood: MoodType) => {
    setSelectedLocalMood(mood);
    onSelectMood(mood, `Merasa ${mood} di halaman utama`);
  };

  const handleSaveJournal = () => {
    if (!journalContent.trim()) return;
    onAddJournal(journalContent);
    // Auto check 'Tulis jurnal' ritual if found
    const journalRitual = rituals.find((r) => r.type === 'journal');
    if (journalRitual && !journalRitual.completed) {
      onToggleRitual(journalRitual.id);
    }
    // Record mood from journal write
    onSelectMood(journalMood, `Menulis jurnal: "${journalContent.slice(0, 30)}..."`);
    
    // Clear and close
    setJournalContent('');
    setIsJournalModalOpen(false);
  };

  // Maps mood types to nice emoji representations and labels matching the screenshot
  const MOOD_DATA = [
    { type: 'sedih' as MoodType, emoji: '😔', label: 'Sedih', bgColor: 'bg-teal-50', outlineColor: 'border-teal-200' },
    { type: 'biasa' as MoodType, emoji: '😐', label: 'Biasa', bgColor: 'bg-teal-50', outlineColor: 'border-teal-200' },
    { type: 'senang' as MoodType, emoji: '😊', label: 'Senang', bgColor: 'bg-teal-50', outlineColor: 'border-teal-200' },
    { type: 'excited' as MoodType, emoji: '🤩', label: 'Excited', bgColor: 'bg-teal-50', outlineColor: 'border-teal-200' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Momentum Kamu Streak Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/15 via-primary/5 to-secondary/10 p-6 border border-primary/10 shadow-sm mb-lg">
        <div className="flex justify-between items-center z-10 relative">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-1">MOMENTUM KAMU</span>
            <h3 className="text-2xl font-extrabold text-primary mb-1">
              {streak} Hari Beruntun
            </h3>
            <p className="text-slate-600 text-sm">
              Teruslah bersinar, <span className="font-semibold text-primary">{userName}</span>.
            </p>
          </div>
          {/* Circular halo status container */}
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-md border border-primary/20 relative">
            <div className="absolute inset-1 rounded-full border-4 border-primary/20 border-t-primary animate-spin duration-3000"></div>
            <span className="text-xl">✨</span>
          </div>
        </div>
      </div>

      {/* Mood Selector: "Bagaimana perasaanmu?" */}
      <div className="glass-card rounded-[2rem] p-6 shadow-sm border border-primary/5 mb-lg text-center">
        <h4 className="text-lg font-bold text-slate-800 mb-5">Bagaimana perasaanmu hari ini?</h4>
        <div className="grid grid-cols-4 gap-3">
          {MOOD_DATA.map((mood) => {
            const isSelected = selectedLocalMood === mood.type;
            return (
              <button
                key={mood.type}
                id={`mood-btn-${mood.type}`}
                onClick={() => handleMoodClick(mood.type)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 active:scale-95 ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/30 scale-105'
                    : 'bg-teal-50/40 text-slate-700 border-primary/5 hover:border-primary/20 hover:bg-teal-50/70'
                }`}
              >
                <span className="text-3xl mb-1.5 filter drop-shadow-sm">{mood.emoji}</span>
                <span className="text-xs font-bold">{mood.label}</span>
              </button>
            );
          })}
        </div>
        {selectedLocalMood && (
          <div className="mt-4 text-xs font-medium text-emerald-700 bg-emerald-50 py-1.5 px-3 rounded-full inline-block animate-in fade-in duration-300">
            Mood telah tercatat ke dalam jejak harianmu! 🌿
          </div>
        )}
      </div>

      {/* Checklist Ritual Harian */}
      <div className="glass-card rounded-[2rem] p-6 shadow-sm border border-primary/5 mb-lg">
        <div className="flex justify-between items-center mb-5">
          <h4 className="text-lg font-bold text-slate-800">Ritual Harian</h4>
          <span className="text-xs font-semibold bg-primary-container text-on-primary-container px-3 py-1 rounded-full">
            {completedCount}/{totalCount} Selesai
          </span>
        </div>

        <div className="space-y-3">
          {rituals.map((ritual) => (
            <div
              key={ritual.id}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                ritual.completed
                  ? 'bg-primary-container/20 border-primary/10 opacity-75'
                  : 'bg-white border-slate-100 hover:border-primary/20'
              }`}
            >
              {/* Checkbox Trigger */}
              <button
                id={`ritual-check-${ritual.id}`}
                onClick={() => {
                  if (ritual.type === 'journal' && !ritual.completed) {
                    setIsJournalModalOpen(true);
                  } else {
                    onToggleRitual(ritual.id);
                  }
                }}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 cursor-pointer transition-all ${
                  ritual.completed
                    ? 'bg-primary border-primary text-white'
                    : 'border-slate-300 hover:border-primary'
                }`}
              >
                {ritual.completed && (
                  <svg className="w-4 h-4 stroke-current stroke-[3px]" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              <div className="flex-grow">
                <p className={`text-sm font-bold text-slate-800 ${ritual.completed ? 'line-through text-slate-400' : ''}`}>
                  {ritual.title}
                </p>
                <p className="text-xs text-slate-500">{ritual.description}</p>
              </div>

              {/* Auxiliary Icons matching screenshot visual cue styles */}
              <div className="text-slate-300">
                {ritual.type === 'breath' && <SelfImprovement className="w-5 h-5 text-primary/40" />}
                {ritual.type === 'water' && <span className="text-lg opacity-40">💧</span>}
                {ritual.type === 'journal' && <EditNote className="w-5 h-5 text-secondary/40" />}
              </div>
            </div>
          ))}
        </div>

        {/* Suggest self-improvement action */}
        <button
          onClick={onOpenSelfCareTab}
          className="mt-5 w-full flex items-center justify-center gap-2 py-3 px-4 border border-dashed border-primary/20 rounded-2xl text-primary text-sm font-bold hover:bg-primary/5 transition-colors cursor-pointer"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Eksplor Aktivitas Perawatan Diri</span>
        </button>
      </div>

      {/* Journal Popup Modal */}
      {isJournalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-slate-800 mb-1">Tulis Jurnal Harian</h3>
              <p className="text-xs text-slate-500 mb-4">Tuangkan perasaan dan hal baik yang terjadi hari ini.</p>

              {/* Journal feeling selector */}
              <p className="text-xs font-bold text-slate-700 mb-2">Bagaimana mood tulisanmu?</p>
              <div className="flex justify-between gap-2 mb-4">
                {MOOD_DATA.map((mood) => (
                  <button
                    key={mood.type}
                    onClick={() => setJournalMood(mood.type)}
                    className={`flex-1 flex flex-col items-center p-2 rounded-xl border text-xs font-bold transition-all ${
                      journalMood === mood.type
                        ? 'bg-primary text-white border-primary'
                        : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <span className="text-xl mb-0.5">{mood.emoji}</span>
                    <span className="text-[10px]">{mood.label}</span>
                  </button>
                ))}
              </div>

              {/* Textarea Input */}
              <textarea
                value={journalContent}
                onChange={(e) => setJournalContent(e.target.value)}
                rows={4}
                className="w-full p-4 text-sm text-slate-800 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all placeholder:text-slate-400"
                placeholder="Aku bersyukur karena hari ini..."
              ></textarea>

              {/* Actions */}
              <div className="flex gap-2 mt-5">
                <button
                  onClick={() => setIsJournalModalOpen(false)}
                  className="flex-1 py-3 px-4 border border-slate-150 rounded-full text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  onClick={handleSaveJournal}
                  disabled={!journalContent.trim()}
                  className={`flex-1 py-3 px-4 rounded-full text-sm font-bold text-white transition-all ${
                    journalContent.trim()
                      ? 'bg-primary hover:brightness-110 active:scale-95 shadow-md shadow-primary/20 cursor-pointer'
                      : 'bg-slate-200 cursor-not-allowed'
                  }`}
                >
                  Simpan Jurnal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
