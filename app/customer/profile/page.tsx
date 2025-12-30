import { User, ShieldCheck, LogOut, Camera, Verified, MapPin, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans italic uppercase">
      <main className="flex-grow w-full px-4 py-12 md:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-8">
            <div className="rounded-[2rem] bg-card border-2 border-border p-8 flex flex-col items-center text-center shadow-xl">
              <div className="relative mb-6 group cursor-pointer">
                <div className="h-28 w-28 rounded-full border-4 border-primary overflow-hidden relative shadow-2xl">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqLPWRQY03hJvCrzXn63IcjPsJQ0Z02FABYOiCkX6mOiAWHaWNMGK7Xl-qeGSY0kJY-jsbXmYUzCrVTdGpoLDlToySHG4YZIGoLVyLr25bPFgGHsfxU_gD7EWi6cUU19UcKRgFJHx24MXPlGtX0q5eOrZUjlzhlgtOA4L_LJ9X5LKI-Y6NBJcUAXiY0BpyydPVlB-qaLupuJSXWJj3_lnVryNYJebOVjCOWHgyz0m7BOu_6w5VRSfKwX9wDMDIBIbH29tyUZ_Bj1c"
                    alt="User"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-1 right-1 h-6 w-6 rounded-full bg-green-500 border-4 border-card"></div>
              </div>
              <h3 className="text-2xl font-black tracking-tight italic">NGUYỄN VĂN A</h3>
              <p className="text-[10px] font-black text-muted-foreground tracking-[0.2em] mb-6">CUSTOMER@MOTOSAFE.VN</p>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                <span className="px-3 py-1 rounded-lg text-[8px] font-black bg-primary/10 text-primary border border-primary/20">
                  PRO MEMBER
                </span>
                <span className="px-3 py-1 rounded-lg text-[8px] font-black bg-green-500/10 text-green-500 border border-green-500/20">
                  XÁC MINH
                </span>
              </div>

              <div className="w-full space-y-3">
                <Button className="w-full h-12 text-xs font-black italic rounded-xl border-2 tracking-widest">
                  CẬP NHẬT ẢNH
                </Button>
              </div>
            </div>

            <nav className="rounded-[2rem] bg-card border-2 border-border overflow-hidden shadow-xl p-3">
              <div className="space-y-1">
                <ProfileNavItem icon={<User className="h-4 w-4" />} label="THÔNG TIN CÁ NHÂN" active />
                <ProfileNavItem icon={<Package className="h-4 w-4" />} label="LỊCH SỬ ĐƠN HÀNG" href="/orders" />
                <ProfileNavItem icon={<MapPin className="h-4 w-4" />} label="ĐỊA CHỈ NHẬN HÀNG" />
                <ProfileNavItem icon={<ShieldCheck className="h-4 w-4" />} label="BẢO MẬT & MẬT KHẨU" />
              </div>
              <div className="mt-4 pt-4 border-t-2 border-border">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive font-black italic rounded-xl h-12 px-4 hover:bg-destructive/10"
                >
                  <LogOut className="mr-3 h-5 w-5" />
                  ĐĂNG XUẤT
                </Button>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-10">
            <section className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <div className="border-l-8 border-primary pl-8 mb-8">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter flex items-center gap-4 italic">
                  THÔNG TIN CÁ NHÂN
                </h2>
              </div>

              <div className="rounded-[2.5rem] bg-card border-2 border-border p-10 shadow-2xl">
                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                        HỌ VÀ TÊN
                      </Label>
                      <Input
                        defaultValue="NGUYỄN VĂN A"
                        className="h-14 font-black italic border-2 rounded-xl bg-muted/30"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                        SỐ ĐIỆN THOẠI
                      </Label>
                      <Input
                        defaultValue="09XX XXX XXX"
                        className="h-14 font-black italic border-2 rounded-xl bg-muted/30"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                        EMAIL XÁC THỰC
                      </Label>
                      <div className="relative">
                        <Input
                          defaultValue="CUSTOMER@MOTOSAFE.VN"
                          disabled
                          className="h-14 font-black italic border-2 rounded-xl bg-muted opacity-60"
                        />
                        <Verified className="absolute right-4 top-4 h-6 w-6 text-green-500" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                        NGÀY SINH
                      </Label>
                      <Input type="date" className="h-14 font-black italic border-2 rounded-xl bg-muted/30" />
                    </div>
                  </div>

                  <div className="pt-6 border-t-2 border-border flex justify-end">
                    <Button className="h-14 px-10 text-lg font-black italic rounded-xl tracking-widest shadow-xl shadow-primary/20">
                      LƯU THAY ĐỔI
                    </Button>
                  </div>
                </form>
              </div>
            </section>

            {/* Recent Orders Overview */}
            <section className="animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              <h3 className="text-xl font-black tracking-tight mb-6 flex items-center gap-3 italic">
                <Package className="h-6 w-6 text-primary" />
                ĐƠN HÀNG GẦN ĐÂY
              </h3>
              <div className="rounded-[2rem] bg-card border-2 border-border overflow-hidden shadow-xl">
                <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="h-16 w-16 bg-muted rounded-xl border-2 border-border flex items-center justify-center">
                      <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-black italic text-lg tracking-tight">ORDER #GP-2025-8392</h4>
                      <p className="text-[10px] font-black text-muted-foreground tracking-widest">
                        28/12/2025 - ĐANG XỬ LÝ
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                    <span className="text-2xl font-black italic tracking-tighter">1.250.000₫</span>
                    <Link href="/orders">
                      <Button variant="outline" className="rounded-xl font-black italic border-2 bg-transparent">
                        CHI TIẾT
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

function ProfileNavItem({ icon, label, active, href = "#" }: any) {
  return (
    <Link href={href}>
      <div
        className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all cursor-pointer border-l-4 ${active ? "bg-primary/10 text-primary border-primary" : "text-muted-foreground hover:bg-muted/50 border-transparent"}`}
      >
        {icon}
        <span className="text-xs font-black italic tracking-widest">{label}</span>
      </div>
    </Link>
  )
}
