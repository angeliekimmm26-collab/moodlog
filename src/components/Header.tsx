import { Settings } from './Icons';

interface HeaderProps {
  title?: string;
  avatarUrl?: string;
  onSettingsClick: () => void;
}

export default function Header({ title = "Serenity", avatarUrl, onSettingsClick }: HeaderProps) {
  // Safe high-fidelity avatar default matching a peaceful headshot
  const defaultAvatar = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/5 shadow-sm transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center px-6 h-16 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-primary/20 ring-2 ring-white/50">
            <img
              alt="User Profile"
              className="w-full h-full object-cover"
              src={avatarUrl || defaultAvatar}
              onError={(e) => {
                // Safe error fallback
                (e.target as HTMLImageElement).src = defaultAvatar;
              }}
            />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-primary">
            {title}
          </h1>
        </div>
        <button
          id="btn-header-settings"
          onClick={onSettingsClick}
          className="w-9 h-9 flex items-center justify-center text-primary/80 hover:text-primary hover:bg-primary/5 rounded-full transition-colors cursor-pointer"
          title="Pengaturan"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
