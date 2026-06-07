import { Home, ChatBubble, CalendarMonth, TaskAlt } from './Icons';

interface BottomNavProps {
  currentTab: 'home' | 'chat' | 'history' | 'selfcare';
  onTabChange: (tab: 'home' | 'chat' | 'history' | 'selfcare') => void;
}

export default function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-primary/10 shadow-[0_-8px_30px_rgba(0,0,0,0.02)] px-4 pb-safe pt-2">
      <div className="flex justify-around items-center max-w-md mx-auto h-16">
        {/* Home Tab */}
        <button
          id="btn-nav-home"
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center transition-all duration-200 w-16 py-1 ${
            currentTab === 'home'
              ? 'text-primary font-bold scale-105'
              : 'text-surface-variant text-slate-500 hover:text-primary'
          }`}
        >
          <Home className={`w-6 h-6 mb-0.5 ${currentTab === 'home' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
          <span className="text-[11px] tracking-wide">Home</span>
        </button>

        {/* Chat Tab */}
        <button
          id="btn-nav-chat"
          onClick={() => onTabChange('chat')}
          className={`flex flex-col items-center justify-center transition-all duration-200 w-16 py-1 ${
            currentTab === 'chat'
              ? 'text-primary font-bold scale-105'
              : 'text-surface-variant text-slate-500 hover:text-primary'
          }`}
        >
          <div className={`relative ${currentTab === 'chat' ? 'bg-primary/10 px-3 py-0.5 rounded-full mb-0.5' : ''}`}>
            <ChatBubble className={`w-6 h-6 ${currentTab === 'chat' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
          </div>
          <span className="text-[11px] tracking-wide">Chat</span>
        </button>

        {/* History Tab */}
        <button
          id="btn-nav-history"
          onClick={() => onTabChange('history')}
          className={`flex flex-col items-center justify-center transition-all duration-200 w-16 py-1 ${
            currentTab === 'history'
              ? 'text-primary font-bold scale-105'
              : 'text-surface-variant text-slate-500 hover:text-primary'
          }`}
        >
          <CalendarMonth className={`w-6 h-6 mb-0.5 ${currentTab === 'history' ? 'stroke-[2.5px]' : 'stroke-2'}`} />
          <span className="text-[11px] tracking-wide">History</span>
        </button>

        {/* Self-Care Tab */}
        <button
          id="btn-nav-selfcare"
          onClick={() => onTabChange('selfcare')}
          className={`flex flex-col items-center justify-center transition-all duration-200 ${
            currentTab === 'selfcare'
              ? 'bg-primary text-white rounded-full px-5 py-2 shadow-md shadow-primary/20 scale-105'
              : 'text-slate-500 hover:text-primary w-16 py-1'
          }`}
        >
          <div className="flex items-center gap-1">
            <TaskAlt className="w-5 h-5" />
            {currentTab === 'selfcare' && (
              <span className="text-[11px] font-bold tracking-tight">Self-Care</span>
            )}
          </div>
          {currentTab !== 'selfcare' && (
            <span className="text-[11px] tracking-wide mt-0.5">Self-Care</span>
          )}
        </button>
      </div>
      {/* Home Indicator Guard for mobile devices */}
      <div className="h-1.5 w-full"></div>
    </nav>
  );
}
