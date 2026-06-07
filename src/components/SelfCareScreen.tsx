import { useState, useEffect } from 'react';
import { Air, SelfImprovement, EditNote, Bedtime, PlayCircle, Schedule, ChevronRight } from './Icons';

interface SelfCareScreenProps {
  onAddJournal: (text: string) => void;
  journals: string[];
}

export default function SelfCareScreen({ onAddJournal, journals }: SelfCareScreenProps) {
  // Navigation states inside the tab
  const [activeTabPanel, setActiveTabPanel] = useState<'none' | 'breath' | 'meditation' | 'journals' | 'sleep'>('none');
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null);

  // Breathing loop state
  const [breathPhase, setBreathPhase] = useState<'ready' | 'inhale' | 'hold' | 'exhale'>('ready');
  const [breathCounter, setBreathCounter] = useState(4);
  
  // Meditation timer state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes default

  // Recommendation articles database
  const RECOMMENDATIONS = [
    {
      id: 'r1',
      title: 'Cara Mengatasi Cemas Berlebih',
      category: 'ARTIKEL',
      duration: '4 mnt baca',
      description: '5 langkah sederhana untuk menenangkan pikiran yang riuh.',
      content: `Pikiran cemas sering kali mendahului kendali kita. Namun dengan melatih respons fisiologis sederhana ini, Anda bisa meredakan badai kecemasan dalam sekejap:\n\n
1. **Fokus pada Pijakan**: Duduklah dengan kedua kaki rata di atas lantai, rasakan beban gravitasi tubuh Anda secara penuh.\n
2. **Ubah Pandangan**: Carilah 5 objek di sekitar Anda, sebutkan warnanya secara bergantian (Grounding 5-4-3-2-1).\n
3. **Pernapasan Diafragma**: Hirup napas lambat-lambat dari hidung hingga perut terasa mengembang, lalu hembuskan dua kali lebih panjang lewat mulut.\n
4. **Relaksasi Otot Progresif**: Genggam tangan Anda sekuat-kuatnya selama 5 detik, kemudian lepaskan. Rasakan perbedaan sensasi ketegangannya.\n
5. **Validasi Perasaan**: Katakan pada diri Anda, "Perasaan cemas ini terasa tidak nyaman sekarang, tetapi ia akan segera berlalu."`
    },
    {
      id: 'r2',
      title: 'Latihan Pernapasan 4-7-8',
      category: 'LATIHAN',
      duration: '5 mnt',
      description: 'Teknik pernapasan klasik untuk relaksasi instan.',
      content: `Teknik 4-7-8 dikembangkan oleh Dr. Andrew Weil sebagai penenang sistem saraf alami:\n\n
1. **Persiapan**: Tutup mulut dan hembuskan napas habis melalui mulut dengan suara mendesing.\n
2. **Hirup (4 Detik)**: Hirup napas pelan tanpa suara lewat hidung dalam hitungan 4 detik.\n
3. **Tahan (7 Detik)**: Tahan napas Anda selama 7 detik.\n
4. **Hembuskan (8 Detik)**: Hembuskan napas sepenuhnya lewat mulut dengan suara mendesing selama 8 detik.\n
5. **Siklus**: Ulangi siklus ini sebanyak 4 kali berturut-turut untuk meredakan ketegangan otot tubuh.`
    },
    {
      id: 'r3',
      title: 'Menulis Jurnal Rasa Syukur',
      category: 'TIPS',
      duration: '3 mnt baca',
      description: 'Awali harimu dengan fokus pada hal-hal baik.',
      content: `Menulis tentang kebaikan-kebaikan kecil terbukti secara klinis melatih otak agar lebih tangguh terhadap depresi:\n\n
1. **Mulai dari yang Kecil**: Sebutkan 3 hal kecil yang membahagiakanmu hari ini (misal: secangkir teh hangat, sapaan teman, atau cuaca yang teduh).\n
2. **Gali Lebih Dalam**: Mengapa hal kecil tersebut terasa spesial? Tulis deskripsi emosi Anda.\n
3. **Fokus pada Manusia**: Berterima kasihlah secara lisan atau batin atas peran orang lain dalam hidup Anda hari ini.\n
4. **Konsistensi**: Lakukan ritual menulis jurnal ini di jam yang sama setiap pagi atau malam untuk melatih kebiasaan positif.`
    }
  ];

  // Breath loop countdown side effect
  useEffect(() => {
    if (activeTabPanel !== 'breath' || breathPhase === 'ready') return;

    const timer = setInterval(() => {
      setBreathCounter((prev) => {
        if (prev <= 1) {
          // Transition to next phase
          if (breathPhase === 'inhale') {
            setBreathPhase('hold');
            return 4; // hold 4 seconds
          } else if (breathPhase === 'hold') {
            setBreathPhase('exhale');
            return 4; // exhale 4 seconds
          } else if (breathPhase === 'exhale') {
            setBreathPhase('inhale');
            return 4; // repeat inhale
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [breathPhase, activeTabPanel]);

  const handleStartBreathing = () => {
    setBreathPhase('inhale');
    setBreathCounter(4);
  };

  const handleStopBreathing = () => {
    setBreathPhase('ready');
  };

  // Meditation timer countdown side effect
  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          // Auto check meditation ritual on complete if required
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rSecs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rSecs).padStart(2, '0')}`;
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Page Title Header */}
      <div className="mb-lg mt-2">
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight mb-1">Ruang Perawatan Diri</h2>
        <p className="text-slate-500 text-sm">Temukan ketenangan di tengah hiruk pikuk harimu.</p>
      </div>

      {/* Featured Banner: Activity of the Day */}
      <div className="relative overflow-hidden rounded-[2rem] h-60 shadow-md group cursor-pointer border border-primary/10 mb-lg">
        <img
          alt="Mist forest meditation"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
          src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=600&h=400"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent flex flex-col justify-end p-6 select-none">
          <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest rounded-full mb-2 w-fit">
            Aktivitas Hari Ini
          </span>
          <h3 className="text-white text-lg font-extrabold mb-1.5 leading-tight">
            Meditasi Terpandu: 10 Menit Ketenangan
          </h3>
          <div className="flex items-center gap-4 text-white/90">
            <span className="flex items-center gap-1 text-xs font-bold">
              <Schedule className="w-4 h-4 text-secondary-container" />
              10 Menit
            </span>
            <button
              onClick={() => {
                setActiveTabPanel('meditation');
                setTimeLeft(600);
                setIsTimerRunning(true);
              }}
              className="flex items-center gap-1 text-xs font-bold text-secondary-container hover:underline cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Mulai Sekarang
            </button>
          </div>
        </div>
      </div>

      {/* Categories Bento Grid Section */}
      <div className="mb-10">
        <h3 className="text-lg font-extrabold text-slate-800 mb-4 px-1">Kategori Perawatan</h3>
        <div className="grid grid-cols-2 gap-4">
          {/* Pernapasan (Breathing Loop) */}
          <button
            onClick={() => {
              setActiveTabPanel('breath');
              handleStartBreathing();
            }}
            className="bg-primary/5 p-5 rounded-[2rem] flex flex-col items-center justify-center text-center hover:bg-primary/10 transition-all cursor-pointer group border border-primary/5 shadow-sm focus:outline-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center text-primary mb-3 group-hover:scale-105 transition-transform">
              <Air className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <span className="text-sm font-bold text-slate-800">Pernapasan</span>
          </button>

          {/* Meditasi (Timer session) */}
          <button
            onClick={() => {
              setActiveTabPanel('meditation');
              setIsTimerRunning(false);
            }}
            className="bg-emerald-500/5 p-5 rounded-[2rem] flex flex-col items-center justify-center text-center hover:bg-emerald-500/10 transition-all cursor-pointer group border border-emerald-500/5 shadow-sm focus:outline-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 mb-3 group-hover:scale-105 transition-transform">
              <SelfImprovement className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <span className="text-sm font-bold text-slate-800">Meditasi</span>
          </button>

          {/* Jurnal View history logs */}
          <button
            onClick={() => setActiveTabPanel('journals')}
            className="bg-secondary/5 p-5 rounded-[2rem] flex flex-col items-center justify-center text-center hover:bg-secondary/10 transition-all cursor-pointer group border border-secondary/5 shadow-sm focus:outline-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-secondary mb-3 group-hover:scale-105 transition-transform">
              <EditNote className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <span className="text-sm font-bold text-slate-800">Jurnal Anda</span>
          </button>

          {/* Tips Tidur Sleeping Quality */}
          <button
            onClick={() => setActiveTabPanel('sleep')}
            className="bg-slate-500/5 p-5 rounded-[2rem] flex flex-col items-center justify-center text-center hover:bg-slate-500/10 transition-all cursor-pointer group border border-slate-500/5 shadow-sm focus:outline-none"
          >
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 mb-3 group-hover:scale-105 transition-transform">
              <Bedtime className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <span className="text-sm font-bold text-slate-800">Tips Tidur</span>
          </button>
        </div>
      </div>

      {/* Recommended Articles/Latihan Section */}
      <div>
        <h3 className="text-lg font-extrabold text-slate-800 mb-4 px-1">Rekomendasi Untukmu</h3>
        <div className="space-y-3">
          {RECOMMENDATIONS.map((rec) => (
            <div
              key={rec.id}
              onClick={() => setSelectedRecommendation(rec.id)}
              className="glass-card p-4 rounded-3xl flex gap-4 items-center hover:shadow-md transition-all cursor-pointer border border-primary/5 active:scale-[0.98]"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-primary-container flex items-center justify-center text-primary flex-shrink-0">
                <Air className="w-7 h-7 stroke-[2px]" />
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                    {rec.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">⏱️ {rec.duration}</span>
                </div>
                <h4 className="text-xs font-extrabold text-slate-800">{rec.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-1">{rec.description}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* POPUP: Breath interactive visual panel */}
      {activeTabPanel === 'breath' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl p-6 text-center animate-in zoom-in-95 duration-300">
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Relaksasi Pernapasan</h3>
            <p className="text-xs text-slate-500 mb-6">Posisikan tubuh Anda sesantai mungkin dan ikuti panduan lingkaran.</p>

            {/* Simulated interactive breathing circle */}
            <div className="w-48 h-48 mx-auto rounded-full flex flex-col items-center justify-center relative mb-6">
              {/* Concentric expanding background */}
              <div className={`absolute inset-0 rounded-full bg-primary/10 transition-transform duration-[4000ms] ease-in-out ${
                breathPhase === 'inhale' ? 'scale-115 opacity-50 bg-primary/20' : 
                breathPhase === 'hold' ? 'scale-115 opacity-70 bg-emerald-500/20' : 
                breathPhase === 'exhale' ? 'scale-90 opacity-30 bg-primary/10' : 'scale-90 opacity-20'
              }`} />
              
              <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center z-10 text-white font-extrabold transition-all duration-300 ${
                breathPhase === 'inhale' ? 'bg-primary' :
                breathPhase === 'hold' ? 'bg-emerald-600' :
                breathPhase === 'exhale' ? 'bg-teal-600' : 'bg-slate-400'
              }`}>
                {breathPhase === 'inhale' && <span className="text-base animate-pulse">Tarik Napas</span>}
                {breathPhase === 'hold' && <span className="text-base">Tahan</span>}
                {breathPhase === 'exhale' && <span className="text-base">Hembuskan</span>}
                {breathPhase === 'ready' && <span className="text-base">Mulai</span>}
                
                <span className="text-3xl font-black mt-1 font-mono">{breathCounter}</span>
              </div>
            </div>

            <div className="flex gap-2">
              {breathPhase === 'ready' ? (
                <button
                  onClick={handleStartBreathing}
                  className="flex-1 py-3 px-4 bg-primary text-white rounded-full text-sm font-bold shadow-md hover:brightness-110 transition-all cursor-pointer"
                >
                  Mulai Latihan
                </button>
              ) : (
                <button
                  onClick={handleStopBreathing}
                  className="flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-full text-sm font-bold hover:bg-slate-200 transition-all cursor-pointer"
                >
                  Selesai
                </button>
              )}
              <button
                onClick={() => {
                  handleStopBreathing();
                  setActiveTabPanel('none');
                }}
                className="py-3 px-6 border border-slate-150 text-slate-500 rounded-full text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP: Meditation timer panel */}
      {activeTabPanel === 'meditation' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl p-6 text-center animate-in zoom-in-95 duration-300">
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Sesi Meditasi Mandiri</h3>
            <p className="text-xs text-slate-500 mb-6 font-medium">Gunakan waktu ini untuk menjernihkan seluruh isi pikiran.</p>

            <div className="w-40 h-40 mx-auto rounded-full bg-emerald-50 border-4 border-emerald-500/20 flex items-center justify-center text-emerald-800 font-mono text-4xl font-black tracking-tight mb-8 shadow-inner select-none">
              {formatTimer(timeLeft)}
            </div>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`flex-1 py-3 px-4 rounded-full text-sm font-bold text-white transition-all shadow-md cursor-pointer ${
                  isTimerRunning ? 'bg-amber-600 shadow-amber-600/10' : 'bg-emerald-600 shadow-emerald-600/10'
                }`}
              >
                {isTimerRunning ? 'Jeda Meditasi' : 'Mulai Meditasi'}
              </button>
              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  setActiveTabPanel('none');
                }}
                className="py-3 px-6 border border-slate-150 text-slate-500 rounded-full text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP: Journals logs Panel */}
      {activeTabPanel === 'journals' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl p-6 flex flex-col h-[70vh] animate-in zoom-in-95 duration-300">
            <h3 className="text-lg font-extrabold text-slate-800 mb-1">Catatan Jurnalku</h3>
            <p className="text-xs text-slate-500 mb-4 font-medium">Simpanan pikiran yang pernah kamu tuangkan harian.</p>

            <div className="flex-grow overflow-y-auto space-y-3 pr-1 py-1 no-scrollbar scrollbar-none">
              {journals.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  <span className="text-3xl block mb-2">✍️</span>
                  Belum ada jurnal harian yang tersimpan.<br />Tulis jurnal pertamamu di halaman Home!
                </div>
              ) : (
                journals.map((text, idx) => (
                  <div key={idx} className="p-4 bg-teal-50/40 border border-primary/5 rounded-2xl">
                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">"{text}"</p>
                    <span className="text-[9px] text-slate-400 block mt-2 text-right">Entri #{idx + 1}</span>
                  </div>
                ))
              )}
            </div>

            <button
              onClick={() => setActiveTabPanel('none')}
              className="mt-4 w-full py-3 bg-slate-100 text-slate-600 text-sm font-bold rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Tutup Catatan
            </button>
          </div>
        </div>
      )}

      {/* POPUP: Sleep Tips */}
      {activeTabPanel === 'sleep' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl p-6 flex flex-col max-h-[80vh] overflow-y-auto animate-in zoom-in-95 duration-300 scrollbar-none no-scrollbar">
            <h3 className="text-lg font-extrabold text-slate-800 mb-1">Tips Tidur Berkualitas 🌙</h3>
            <p className="text-xs text-slate-500 mb-4 font-semibold">Tidur berkualitas adalah tiang penopang mental yang tangguh:</p>

            <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                <span className="font-bold text-slate-800 block mb-0.5">1. Matikan Cahaya Biru</span>
                Hindari penggunaan ponsel atau laptop minimal 30 menit sebelum tidur karena menunda sekresi melatonin.
              </div>
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                <span className="font-bold text-slate-800 block mb-0.5">2. Rutinitas Mandi Air Hangat</span>
                Mandi air hangat membantu menurunkan suhu inti tubuh, memberi isyarat biologis untuk beristirahat.
              </div>
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                <span className="font-bold text-slate-800 block mb-0.5">3. Jam Tidur Konsisten</span>
                Berbaringlah dan bangunlah di jam yang relatif sama setiap hari untuk menjaga jam sirkadian tubuh harmonis.
              </div>
              <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl">
                <span className="font-bold text-slate-800 block mb-0.5">4. Suara Lavender / White Noise</span>
                Gunakan wewangian aromaterapi lavender atau dengarkan suara derai hujan sepoi-sepoi di dalam kamar.
              </div>
            </div>

            <button
              onClick={() => setActiveTabPanel('none')}
              className="mt-6 w-full py-3 bg-slate-100 text-slate-600 text-sm font-bold rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Terima Kasih
            </button>
          </div>
        </div>
      )}

      {/* POPUP: Recommendation detail popup */}
      {selectedRecommendation && (() => {
        const item = RECOMMENDATIONS.find(r => r.id === selectedRecommendation);
        if (!item) return null;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <div className="w-full max-w-sm bg-white rounded-[2rem] shadow-xl p-6 flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-300">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold">
                  {item.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">⏱️ {item.duration}</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800 mb-3">{item.title}</h3>
              
              <div className="flex-grow overflow-y-auto pr-1 py-1 text-slate-600 text-xs leading-relaxed whitespace-pre-wrap no-scrollbar">
                {item.content}
              </div>

              <button
                onClick={() => setSelectedRecommendation(null)}
                className="mt-5 w-full py-3 bg-primary text-white text-sm font-bold rounded-full hover:brightness-110 transition-colors cursor-pointer"
              >
                Selesai Membaca
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
