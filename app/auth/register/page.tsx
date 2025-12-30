import Link from "next/link"
import { Shield, Mail, Lock, User, Phone, CheckCircle2, Circle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function RegisterPage() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background font-sans">
      {/* Left Column: Visual Branding */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6d2EYWOekuutx_sD_w6m79QuK2K5AABUAG25AamvrOu8sNYFoV8_cxCzkY8Bz12OPQI6g4aiFM8lMQoWf23QyXckApfTf-PIWSFWopAQ0uk9FGJX6awOBT3PgpD3RDqu-egk4IHxmM3Z4JWKx9w_T1vMB7bYaylsnq9zi5fT1_Q2pY-7PD6LCTpf_CTYmxzQTBtxwOci960X6CNmJlol3-Yxs3cs9qdc9Ld_UIRY_QPOEVznQP49B0KgjeO-6PPinfeEYyyARew0-"
            alt="Motorbike High Tech"
            className="h-full w-full object-cover opacity-40 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </div>
        <div className="relative z-10 flex flex-col h-full justify-between p-16 xl:p-24">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-xl shadow-primary/20 border-2 border-primary/20">
              <Shield className="size-7" />
            </div>
            <span className="text-3xl font-black tracking-tight uppercase italic text-white">Giải Pháp Việt</span>
          </div>

          <div className="space-y-8 max-w-xl">
            <h1 className="text-4xl xl:text-6xl font-black leading-[1.1] tracking-tight text-white uppercase italic">
              Bảo vệ tài sản <br /> với công nghệ hàng đầu.
            </h1>
            <p className="text-xl text-zinc-400 font-medium italic leading-relaxed">
              Tham gia cùng cộng đồng hơn 50.000 khách hàng tin dùng hệ thống chống trộm MotoSafe của chúng tôi.
            </p>
            <div className="flex items-center gap-6 pt-6">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-12 w-12 rounded-full border-4 border-black bg-zinc-800 overflow-hidden shadow-2xl"
                  >
                    <img
                      src={`/customer-avatar-.jpg?height=48&width=48&query=customer-avatar-${i}`}
                      alt="User"
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-black bg-primary text-[10px] font-black text-white shadow-2xl">
                  +5K
                </div>
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-zinc-300">
                ĐƯỢC TIN DÙNG BỞI CỘNG ĐỒNG BIKER
              </span>
            </div>
          </div>

          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
            © 2025 ANTI THEFT MOTO INC. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>

      {/* Right Column: Register Form */}
      <div className="flex w-full lg:w-1/2 flex-col justify-center overflow-y-auto py-16">
        <div className="mx-auto w-full max-w-lg px-8 lg:px-16">
          <div className="mb-12 flex items-center gap-4 lg:hidden border-l-4 border-primary pl-4">
            <Shield className="size-10 text-primary" />
            <span className="text-2xl font-black uppercase tracking-tight italic">Giải Pháp Việt</span>
          </div>

          <div className="mb-12 space-y-4">
            <h2 className="text-4xl font-black tracking-tight uppercase italic">Tạo tài khoản mới</h2>
            <p className="text-muted-foreground font-medium text-lg italic">
              Gia nhập hệ thống an ninh thông minh hàng đầu ngay hôm nay.
            </p>
          </div>

          <form className="space-y-8 font-bold">
            <div className="space-y-3">
              <Label htmlFor="fullname" className="text-[10px] uppercase tracking-[0.2em] font-black">
                Họ và tên chủ sở hữu <span className="text-primary">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                  id="fullname"
                  placeholder="NGUYỄN VĂN A"
                  className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold uppercase"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] font-black">
                  Địa chỉ Email <span className="text-primary">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="EMAIL@EXAMPLE.COM"
                    className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold uppercase"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="phone" className="text-[10px] uppercase tracking-[0.2em] font-black">
                  Số điện thoại <span className="text-primary">*</span>
                </Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="0912 345 678"
                    className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold uppercase"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label htmlFor="password" className="text-[10px] uppercase tracking-[0.2em] font-black">
                  Mật khẩu <span className="text-primary">*</span>
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="confirm" className="text-[10px] uppercase tracking-[0.2em] font-black">
                  Xác nhận lại <span className="text-primary">*</span>
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                  <Input
                    id="confirm"
                    type="password"
                    placeholder="••••••••"
                    className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-muted/30 p-6 border-2 border-border/50">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4 italic underline decoration-primary decoration-2">
                Tiêu chuẩn bảo mật mật khẩu:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[10px] font-bold uppercase tracking-widest">
                <div className="flex items-center gap-2 text-green-500">
                  <CheckCircle2 className="size-4" />
                  <span>Tối thiểu 8 ký tự</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Circle className="size-4 fill-current opacity-20" />
                  <span>Chữ hoa (A-Z)</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Circle className="size-4 fill-current opacity-20" />
                  <span>Chữ thường (a-z)</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Circle className="size-4 fill-current opacity-20" />
                  <span>Chữ số (0-9)</span>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3 pt-2">
              <Checkbox id="terms" className="h-5 w-5 rounded-md border-2" />
              <label htmlFor="terms" className="text-xs font-black leading-snug uppercase tracking-widest italic">
                Tôi xác nhận đồng ý với{" "}
                <Link href="#" className="text-primary hover:underline">
                  Điều khoản
                </Link>{" "}
                &{" "}
                <Link href="#" className="text-primary hover:underline">
                  Bảo mật
                </Link>
              </label>
            </div>

            <Button className="w-full h-16 font-black text-lg uppercase tracking-widest shadow-2xl shadow-primary/25 rounded-2xl group transition-all active:scale-[0.98]">
              XÁC NHẬN TẠO TÀI KHOẢN
            </Button>
          </form>

          <div className="mt-12 text-center text-sm">
            <p className="font-bold uppercase tracking-widest text-muted-foreground">
              Đã có tài khoản an ninh?{" "}
              <Link href="/login" className="font-black text-primary hover:underline italic ml-2">
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
