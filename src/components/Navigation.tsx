import { Home, User, Settings, Bell } from 'lucide-react';
import { cn } from '../lib/utils';

interface TopBarProps {
  onLogout: () => void;
}

export function TopBar({ onLogout }: TopBarProps) {
  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-surface-container-high fixed top-0 left-0 w-full z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={onLogout}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed hover:scale-105 transition-transform"
          >
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </button>
          <span className="text-xl font-extrabold text-primary">สมาชิก</span>
        </div>
        
        <button className="relative p-2 rounded-full hover:bg-surface-container-low transition-colors group">
          <Bell className="w-6 h-6 text-primary" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-1.5 border-surface" />
        </button>
      </div>
    </header>
  );
}

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'หน้าหลัก' },
    { id: 'profile', icon: User, label: 'โปรไฟล์' },
    { id: 'settings', icon: Settings, label: 'ตั้งค่า' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-surface-container-high px-4 pb-safe pt-3 flex justify-around items-center shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 px-6 py-2 rounded-2xl transition-all duration-300",
              isActive 
                ? "bg-primary/10 text-primary scale-105" 
                : "text-secondary hover:text-primary hover:bg-primary/5"
            )}
          >
            <Icon className={cn("w-6 h-6 transition-all", isActive ? "stroke-[2.5px]" : "stroke-[2px]")} />
            <span className={cn("text-[10px] font-bold tracking-wide uppercase", isActive ? "opacity-100" : "opacity-60")}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
