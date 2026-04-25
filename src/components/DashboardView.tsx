import { motion } from 'motion/react';
import { LogIn, Star, History, Headset, ChevronRight } from 'lucide-react';

export default function DashboardView() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-24"
    >
      {/* Welcome Section */}
      <section className="space-y-1">
        <h1 className="text-3xl font-extrabold text-primary">ยินดีต้อนรับกลับมา คุณซาร่า</h1>
        <p className="text-secondary">ภาพรวมสมาชิกของคุณสำหรับเดือนตุลาคม</p>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Membership */}
        <div className="tonal-layer p-6 rounded-2xl flex flex-col justify-between min-h-[160px] border border-surface-container-high">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">สมาชิกภาพ</span>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full">ใช้งานอยู่</span>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold text-on-surface">ระดับพรีเมียม</h2>
            <p className="text-xs text-secondary mt-1">ต่ออายุวันที่ 12 ธ.ค. 2024</p>
          </div>
        </div>

        {/* Card 2: Last Login */}
        <div className="tonal-layer p-6 rounded-2xl flex flex-col justify-between min-h-[160px] border border-surface-container-high">
          <div className="flex items-center gap-2">
            <LogIn className="w-5 h-5 text-primary" />
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">กิจกรรมล่าสุด</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-on-surface">Oct 24, 2023</h2>
            <p className="text-xs text-secondary mt-1">เวลา 10:45 น. จากลอนดอน</p>
          </div>
        </div>

        {/* Card 3: Points */}
        <div className="tonal-layer p-6 rounded-2xl flex flex-col justify-between min-h-[160px] border border-surface-container-high">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">คะแนนชุมชน</span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-on-surface">12,450</h2>
            <p className="text-xs text-primary font-bold mt-1">ผู้สนับสนุนระดับสูงสุด 5%</p>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <section className="tonal-layer p-8 rounded-3xl border border-surface-container-high">
        <div className="flex justify-between items-end mb-6">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-secondary uppercase tracking-widest">ความคืบหน้าการต่ออายุ</h3>
            <p className="text-xl font-bold text-on-surface">ผ่านมาแล้ว 10 เดือน</p>
          </div>
          <span className="text-lg font-bold text-primary">83%</span>
        </div>
        
        <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "83%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        
        <div className="flex justify-between mt-4 text-[10px] font-bold text-secondary uppercase tracking-widest">
          <span>เข้าร่วมเมื่อ ธ.ค. 2023</span>
          <span>ต่ออายุ ธ.ค. 2024</span>
        </div>
      </section>

      {/* Featured & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-primary-container text-on-primary-container rounded-3xl overflow-hidden relative min-h-[340px] flex flex-col justify-center p-10 shadow-soft">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2674&auto=format&fit=crop" 
              alt="Mountain cabin" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 space-y-6 max-w-sm">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-white/20">สิทธิ์เข้าถึงพิเศษ</span>
            <h3 className="text-3xl font-bold leading-tight">จองที่พักฤดูหนาวในภูเขา</h3>
            <button className="bg-white text-primary px-8 py-3 rounded-xl text-sm font-bold shadow-lg transition-transform active:scale-95 w-fit">
              สำรวจสิทธิประโยชน์สมาชิก
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <button className="tonal-layer w-full p-5 rounded-2xl border border-surface-container-high flex gap-4 items-center group transition-all hover:translate-x-1">
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <History className="text-primary w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-on-surface">รายการล่าสุด</h4>
              <p className="text-xs text-secondary">สมาชิกพรีเมียม - $29.00</p>
            </div>
            <ChevronRight className="ml-auto text-secondary w-5 h-5 group-hover:text-primary transition-colors" />
          </button>

          <button className="tonal-layer w-full p-5 rounded-2xl border border-surface-container-high flex gap-4 items-center group transition-all hover:translate-x-1">
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Headset className="text-primary w-6 h-6" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-on-surface">ต้องการความช่วยเหลือ?</h4>
              <p className="text-xs text-secondary">พูดคุยกับทีมเจ้าหน้าที่ของเรา</p>
            </div>
            <ChevronRight className="ml-auto text-secondary w-5 h-5 group-hover:text-primary transition-colors" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
