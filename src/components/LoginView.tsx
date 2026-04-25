import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, Check, Globe } from 'lucide-react';

interface LoginViewProps {
  onLogin: () => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (email === 'admin' && password === 'password') {
      onLogin();
    } else {
      setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง (Try admin/password)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 md:p-10 bg-surface">
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl grid md:grid-cols-2 bg-surface-container-lowest rounded-[32px] overflow-hidden shadow-soft"
      >
        {/* branding side remains the same */}
        <div className="relative hidden md:flex flex-col justify-between p-12 bg-primary overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <Globe className="text-on-primary w-8 h-8" />
              <span className="text-2xl font-bold text-on-primary">Membership</span>
            </div>
            <h1 className="text-4xl font-bold text-on-primary max-w-xs leading-tight">
              Elegance in community management.
            </h1>
          </div>
          
          <div className="relative z-10 mt-12 grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="w-8 h-8 bg-on-primary/20 rounded-lg flex items-center justify-center mb-3">
                <Check className="text-on-primary w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-on-primary">Secure Access</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 translate-y-6">
              <div className="w-8 h-8 bg-on-primary/20 rounded-lg flex items-center justify-center mb-3">
                <Globe className="text-on-primary w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-on-primary">Member Hub</p>
            </div>
          </div>

          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
              alt="Background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Form Side */}
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <header className="mb-10">
              <h2 className="text-2xl font-bold text-on-surface mb-2">ยินดีต้อนรับกลับมา</h2>
              <p className="text-on-surface-variant text-sm">กรุณากรอกรายละเอียดเพื่อเข้าสู่หน้าแดชบอร์ดของคุณ</p>
            </header>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold ring-1 ring-red-100"
                >
                  {error}
                </motion.div>
              )}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider ml-1" htmlFor="email">อีเมล</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                  <input 
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-outline-variant rounded-xl text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm"
                    id="email"
                    type="text"
                    placeholder="admin"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider ml-1" htmlFor="password">รหัสผ่าน</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                  <input 
                    className="w-full pl-12 pr-12 py-4 bg-surface-container-low border border-outline-variant rounded-xl text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm"
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary transition-all" />
                  <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">จดจำฉัน</span>
                </label>
                <button type="button" className="text-sm font-semibold text-primary hover:underline underline-offset-4">ลืมรหัสผ่าน?</button>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary text-on-primary py-4 px-6 rounded-xl font-bold transition-all hover:bg-primary-container active:scale-[0.98] shadow-lg shadow-primary/10 mt-4"
              >
                เข้าสู่ระบบ
              </button>
            </form>

            <footer className="mt-12 pt-8 border-t border-surface-container-high text-center">
              <p className="text-sm text-on-surface-variant">
                ยังไม่มีบัญชีใช่ไหม? <button className="text-primary font-bold hover:underline underline-offset-4 ml-1">ขอสิทธิ์เข้าใช้งาน</button>
              </p>
            </footer>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
