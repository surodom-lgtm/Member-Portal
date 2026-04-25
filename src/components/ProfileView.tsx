import { motion } from 'motion/react';
import { Camera, CheckCircle, Mail, Phone, Lock, Shield, ChevronRight } from 'lucide-react';

export default function ProfileView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24"
    >
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column */}
        <aside className="w-full lg:w-1/3 flex flex-col gap-8">
          <div className="tonal-layer p-10 rounded-[40px] flex flex-col items-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface-container-high shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-primary text-white p-2.5 rounded-full shadow-xl transition-transform hover:scale-110 active:scale-95">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            
            <div className="mt-8 text-center">
              <h2 className="text-2xl font-extrabold text-on-surface">Alex Thompson</h2>
              <p className="text-secondary font-bold text-sm tracking-wide mt-1">สมาชิกพรีเมียม</p>
            </div>

            <div className="w-full mt-10 space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-surface-container-high/50">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">วันที่ต่ออายุ</span>
                <span className="text-xs font-extrabold text-on-surface">Oct 24, 2024</span>
              </div>
              <div className="space-y-3">
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[75%] rounded-full" />
                </div>
                <p className="text-[10px] text-center font-bold text-secondary uppercase tracking-[0.15em]">9 เดือน จากรอบ 12 เดือน</p>
              </div>
            </div>
          </div>

          <div className="tonal-layer p-8 rounded-[32px] border border-surface-container-high">
            <h3 className="text-xs font-bold text-on-surface uppercase tracking-[0.2em] mb-6">สิทธิประโยชน์สมาชิก</h3>
            <ul className="space-y-4">
              {[
                "เข้าใช้เลานจ์",
                "จองล่วงหน้า",
                "บัตรผ่านสำหรับแขกฟรี (2/เดือน)"
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-4 text-secondary font-medium">
                  <CheckCircle className="text-primary w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right Column Form */}
        <div className="w-full lg:w-2/3">
          <div className="tonal-layer p-8 md:p-12 rounded-[40px] border border-surface-container-high">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-bold text-on-surface">ตั้งค่าโปรไฟล์</h3>
              <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold ring-1 ring-primary/20">ยืนยันบัญชีแล้ว</span>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">ชื่อ-นามสกุล</label>
                  <input className="w-full px-5 py-4 rounded-2xl border border-surface-container-high bg-surface-container-low/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm" defaultValue="Alex Thompson" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">ชื่อที่แสดง</label>
                  <input className="w-full px-5 py-4 rounded-2xl border border-surface-container-high bg-surface-container-low/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm" defaultValue="Alex T." />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">อีเมล</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                  <input className="w-full pl-14 pr-5 py-4 rounded-2xl border border-surface-container-high bg-surface-container-low/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm" defaultValue="alex.thompson@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">เบอร์โทรศัพท์</label>
                <div className="relative group">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                  <input className="w-full pl-14 pr-5 py-4 rounded-2xl border border-surface-container-high bg-surface-container-low/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm" defaultValue="+1 (555) 924-1283" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">ประวัติย่อ</label>
                <textarea className="w-full px-5 py-4 rounded-2xl border border-surface-container-high bg-surface-container-low/30 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-sm min-h-[120px] resize-none" defaultValue="Passionate about community building and sustainable growth. Active member since 2021." />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-surface-container-high mt-8 pt-8">
                <button className="flex-1 bg-primary text-on-primary py-4 rounded-2xl font-bold shadow-lg shadow-primary/10 transition-transform active:scale-95">บันทึกการเปลี่ยนแปลง</button>
                <button className="px-10 py-4 border border-surface-container-high text-secondary hover:bg-surface-container-low rounded-2xl font-bold transition-all">ยกเลิก</button>
              </div>
            </form>

            {/* Security Section */}
            <div className="mt-12 pt-10 border-t border-surface-container-high">
              <h4 className="text-xs font-bold text-on-surface uppercase tracking-[0.2em] mb-6">ความปลอดภัยและการตั้งค่า</h4>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-5 rounded-2xl border border-surface-container-high/60 hover:bg-surface-container-low transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center">
                      <Lock className="text-outline w-5 h-5 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface">รหัสผ่าน</p>
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">เปลี่ยนล่าสุดเมื่อ 3 เดือนที่แล้ว</p>
                    </div>
                  </div>
                  <ChevronRight className="text-secondary w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="w-full flex items-center justify-between p-5 rounded-2xl border border-surface-container-high/60 hover:bg-surface-container-low transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center">
                      <Shield className="text-outline w-5 h-5 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface">การตั้งค่าความเป็นส่วนตัว</p>
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">ควบคุมสิ่งที่ผู้อื่นเห็น</p>
                    </div>
                  </div>
                  <ChevronRight className="text-secondary w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
