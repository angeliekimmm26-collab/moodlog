import { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeScreen from './components/HomeScreen';
import ChatScreen from './components/ChatScreen';
import HistoryScreen from './components/HistoryScreen';
import SelfCareScreen from './components/SelfCareScreen';
import { MoodType, MoodLog, DailyRitual, ChatMessage } from './types';

// Storage configuration keys
const STORAGE_KEY_NAME = 'serenity_username';
const STORAGE_KEY_STREAK = 'serenity_streak';
const STORAGE_KEY_LOGS = 'serenity_mood_logs';
const STORAGE_KEY_JOURNALS = 'serenity_journals';
const STORAGE_KEY_RITUALS = 'serenity_rituals';
const STORAGE_KEY_CHAT = 'serenity_chat';

const DEFAULT_RITUALS: DailyRitual[] = [
  { id: '1', title: 'Meditasi 5 menit', description: 'Ketenangan batin dimulai dari napas.', completed: false, type: 'breath' },
  { id: '2', title: 'Minum air', description: 'Hidrasi untuk pikiran yang jernih.', completed: false, type: 'water' },
  { id: '3', title: 'Tulis jurnal', description: 'Tuangkan pikiranmu hari ini.', completed: false, type: 'journal' },
];

const DEFAULT_CHAT: ChatMessage[] = [
  {
    id: 'bot-init',
    sender: 'bot',
    text: 'Halo! Senang melihatmu kembali. Bagaimana perasaanmu hari ini? Aku di sini untuk mendengarkan jika ada yang ingin kamu ceritakan.',
    timestamp: '09:41 AM',
  },
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'chat' | 'history' | 'selfcare'>('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load persistent user data states
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY_NAME) || 'Cahaya';
  });

  const [streak, setStreak] = useState<number>(() => {
    return Number(localStorage.getItem(STORAGE_KEY_STREAK)) || 7;
  });

  const [moodLogs, setMoodLogs] = useState<MoodLog[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY_LOGS);
    return raw ? JSON.parse(raw) : [];
  });

  const [journals, setJournals] = useState<string[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY_JOURNALS);
    return raw ? JSON.parse(raw) : [];
  });

  const [rituals, setRituals] = useState<DailyRitual[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY_RITUALS);
    return raw ? JSON.parse(raw) : DEFAULT_RITUALS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY_CHAT);
    return raw ? JSON.parse(raw) : DEFAULT_CHAT;
  });

  // Sync state mutations to client local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_NAME, userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STREAK, String(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(moodLogs));
  }, [moodLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_JOURNALS, JSON.stringify(journals));
  }, [journals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_RITUALS, JSON.stringify(rituals));
  }, [rituals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(chatMessages));
  }, [chatMessages]);

  // Action methods
  const handleSelectMood = (mood: MoodType, note?: string) => {
    const today = new Date().toISOString().split('T')[0];
    const newLog: MoodLog = {
      id: `log-${Date.now()}`,
      date: today,
      mood,
      note,
      timestamp: new Date().toISOString(),
    };

    // Replace todays mood log if already set
    setMoodLogs((prev) => {
      const filtered = prev.filter((l) => l.date !== today);
      return [newLog, ...filtered];
    });
  };

  const handleToggleRitual = (id: string) => {
    setRituals((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const handleAddJournal = (text: string) => {
    setJournals((prev) => [text, ...prev]);
  };

  const handleAddChatMessage = (msg: ChatMessage) => {
    setChatMessages((prev) => [...prev, msg]);
  };

  const handleResetApp = () => {
    if (confirm('Apakah Anda yakin ingin mengatur ulang semua data kesehatan mandiri?')) {
      localStorage.clear();
      setUserName('Cahaya');
      setStreak(7);
      setMoodLogs([]);
      setJournals([]);
      setRituals(DEFAULT_RITUALS);
      setChatMessages(DEFAULT_CHAT);
      setIsSettingsOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background relative font-sans leading-relaxed select-none pb-24">
      {/* Absolute top spacer safeguarding status lines */}
      <div className="fixed top-0 left-0 right-0 h-[safe-area-inset-top] bg-white/80 backdrop-blur-md z-[51]"></div>
      
      {/* Native App Custom Header */}
      <Header
        title={userName === 'Cahaya' ? 'Serenity' : `Serenity - ${userName}`}
        onSettingsClick={() => setIsSettingsOpen(true)}
      />

      {/* Main scrolling layout container */}
      <main className="pt-20 px-5 max-w-lg mx-auto w-full pb-20">
        {currentTab === 'home' && (
          <HomeScreen
            userName={userName}
            rituals={rituals}
            streak={streak}
            onSelectMood={handleSelectMood}
            onToggleRitual={handleToggleRitual}
            onAddJournal={handleAddJournal}
            onOpenSelfCareTab={() => setCurrentTab('selfcare')}
          />
        )}

        {currentTab === 'chat' && (
          <ChatScreen
            chatMessages={chatMessages}
            onAddMessage={handleAddChatMessage}
          />
        )}

        {currentTab === 'history' && (
          <HistoryScreen moodLogs={moodLogs} />
        )}

        {currentTab === 'selfcare' && (
          <SelfCareScreen
            onAddJournal={handleAddJournal}
            journals={journals}
          />
        )}
      </main>

      {/* Persistent iOS-styled bottom tab navigator */}
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />

      {/* Settings Modal Popup */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6">
              <h3 className="text-lg font-extrabold text-slate-800 mb-1">Pengaturan Profil</h3>
              <p className="text-xs text-slate-500 mb-4 font-semibold">Ubah nama panggilan atau kelola data Anda.</p>

              <div className="space-y-4">
                {/* Username Input */}
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Nama Panggilan</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                    placeholder="Nama Anda..."
                  />
                </div>

                {/* Streak Counter Controller */}
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Jumlah Streak (Hari)</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setStreak((s) => Math.max(0, s - 1))}
                      className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center font-bold font-mono transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-base font-black font-mono flex-grow text-center bg-slate-50 py-1.5 rounded-xl border border-slate-100">
                      {streak}
                    </span>
                    <button
                      onClick={() => setStreak((s) => s + 1)}
                      className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center font-bold font-mono transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Reset Trigger */}
                <div className="pt-4 border-t border-slate-100 mt-5">
                  <button
                    onClick={handleResetApp}
                    className="w-full py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Reset Semua Data 🗑️
                  </button>
                </div>
              </div>

              {/* Close handles */}
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="mt-6 w-full py-3 bg-primary text-white font-bold rounded-full hover:brightness-110 active:scale-95 transition-all text-sm cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
