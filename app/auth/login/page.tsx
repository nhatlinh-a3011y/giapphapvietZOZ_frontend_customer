import Link from "next/link"
import { Shield, Eye, Mail, Lock, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full bg-background font-sans">
      {/* Left Column: Branding Content */}
      <div className="hidden md:flex md:w-1/2 lg:w-7/12 relative bg-zinc-950 overflow-hidden items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgFWCb9Q66nuUlUpg8cAJPlUyjVJ5s14wiacT5jnMN-ckpY4oV7R-dvFf17eSws76ZfUHb87LM5-qSH1WmK969iP3JwwfmMlEkWi2tyEDoUJf9gh3_-mjFLOMm4jPGtW-Uw_aZpsm59cDU3mJzRJ1SEP9v--n9MUw0DVG2-pHb4ZZKVE8t_tFk2m_IQYERGBKQp_Pd7RHT0BLHQX3KMYrGLvNCrgXNgsE5wC7VAjslPJqV0tz1W2qbmKJjXdwZmSl3Ch43W7x9T4I4"
            alt="Motorcycle Detail"
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
        <div className="relative z-20 max-w-lg px-8 lg:px-12 space-y-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="size-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary border-2 border-primary/20 shadow-lg shadow-primary/20">
              <Shield className="size-7" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white uppercase italic">Giải Pháp Việt</h1>
          </div>
          <h2 className="text-4xl lg:text-6xl font-black leading-[1.1] tracking-tight text-white mb-6 uppercase">
            Bảo vệ tài sản của bạn mọi lúc, mọi nơi
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed italic font-medium">
            Công nghệ chống trộm tiên tiến nhất cho xế yêu. Theo dõi vị trí và cảnh báo tức thời ngay trên điện thoại
            của bạn.
          </p>
          <div className="grid grid-cols-1 gap-5 text-sm font-black text-zinc-300 uppercase tracking-widest">
            {["Định vị GPS chính xác", "Cảnh báo chuyển động", "Khóa xe từ xa 4G"].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 text-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Login Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 py-12">
        <div className="w-full max-w-md mx-auto space-y-10">
          <div className="md:hidden flex items-center gap-3 mb-8 border-l-4 border-primary pl-4">
            <Shield className="size-8 text-primary" />
            <h2 className="text-2xl font-black uppercase tracking-tight italic">Giải Pháp Việt</h2>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight uppercase italic">Chào mừng trở lại</h2>
            <p className="text-muted-foreground font-medium text-lg leading-relaxed">
              Đăng nhập để quản lý thiết bị bảo mật và xem trạng thái xe của bạn.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 font-black text-[10px] uppercase tracking-[0.2em]">
            <Button variant="outline" className="h-14 bg-transparent border-2 rounded-xl group">
              <span className="group-hover:text-primary transition-colors">Google</span>
            </Button>
            <Button variant="outline" className="h-14 bg-transparent border-2 rounded-xl group">
              <span className="group-hover:text-primary transition-colors">Facebook</span>
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-border" />
            </div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em]">
              <span className="bg-background px-4 text-muted-foreground/50 italic">Hoặc đăng nhập bằng Email</span>
            </div>
          </div>

          <form className="space-y-8 font-bold">
            <div className="space-y-3">
              <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] font-black">
                Email hoặc Số điện thoại
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                  id="email"
                  placeholder="NGUYENVAN@EMAIL.COM"
                  className="pl-12 h-14 bg-muted/30 border-2 rounded-xl font-bold uppercase"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-[10px] uppercase tracking-[0.2em] font-black">
                  Mật khẩu bảo mật
                </Label>
                <Link
                  href="#"
                  className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest"
                >
                  Quên mật khẩu?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="px-12 h-14 bg-muted/30 border-2 rounded-xl font-bold"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Eye className="size-5" />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Checkbox id="remember" className="h-5 w-5 rounded-md border-2" />
              <label htmlFor="remember" className="text-xs font-black leading-none uppercase tracking-widest italic">
                Ghi nhớ phiên đăng nhập
              </label>
            </div>

            <Button className="w-full h-16 font-black text-lg uppercase tracking-widest shadow-2xl shadow-primary/25 rounded-2xl group active:scale-[0.98] transition-all">
              ĐĂNG NHẬP NGAY
            </Button>
          </form>

          <p className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground pt-4">
            Chưa có tài khoản?{" "}
            <Link href="/auth/register" className="font-black text-primary hover:underline italic ml-2">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
