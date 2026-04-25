import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LoginView from './components/LoginView';
import DashboardView from './components/DashboardView';
import ProfileView from './components/ProfileView';
import { TopBar, BottomNav } from './components/Navigation';

type View = 'login' | 'dashboard';
type Tab = 'home' | 'profile' | 'settings';

export default function App() {
  const [view, setView] = useState<View>('login');
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isReady, setIsReady] = useState(false);

  // Subtle splash fade-in
  useEffect(() => {
    setIsReady(true);
  }, []);

  const handleLogin = () => {
    setView('dashboard');
    setActiveTab('home');
  };

  const handleLogout = () => {
    setView('login');
  };

  if (!isReady) return null;

  return (
    <div className="min-h-screen text-on-surface selection:bg-primary/10">
      <AnimatePresence mode="wait">
        {view === 'login' ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <LoginView onLogin={handleLogin} />
          </motion.div>
        ) : (
          <motion.div
            key="app-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-24 px-6 md:px-10 max-w-[1200px] mx-auto"
          >
            <TopBar onLogout={handleLogout} />
            
            <main>
              <AnimatePresence mode="wait">
                {activeTab === 'home' && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <DashboardView />
                  </motion.div>
                )}
                
                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProfileView />
                  </motion.div>
                )}

                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mb-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      >
                        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </motion.div>
                    </div>
                    <h2 className="text-xl font-bold text-on-surface mb-2">หน้าการตั้งค่า</h2>
                    <p className="text-secondary max-w-[280px]">หน้านี้กำลังอยู่ระหว่างการพัฒนา กรุณากลับมาตรวจสอบอีกครั้งในภายหลัง</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            <BottomNav activeTab={activeTab} setActiveTab={(tab) => setActiveTab(tab as Tab)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

