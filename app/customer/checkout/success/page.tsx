import type React from "react"
import { Check, ArrowRight, Shield, Reply as Replay } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function CheckoutSuccessPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background font-sans italic uppercase">
      <main className="flex-grow w-full px-4 py-12 md:px-6 lg:px-40 flex justify-center">
        <div className="w-full max-w-[800px] flex flex-col items-center">
          {/* Success Hero */}
          <div className="flex flex-col items-center text-center mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 shadow-[0_0_40px_-10px_rgba(17,82,212,0.5)]">
              <div className="absolute inset-0 rounded-full border border-primary/30"></div>
              <Check className="h-12 w-12 text-primary stroke-[4px]" />
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter mb-4 italic">THANH TOÁN THÀNH CÔNG!</h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-[500px] font-bold tracking-widest">
              Xác nhận đơn hàng đã được gửi tới <span className="text-foreground">CUSTOMER@GP-MOTOSAFE.VN</span>.
            </p>
          </div>

          {/* Main Details Card */}
          <div className="w-full overflow-hidden rounded-[2rem] border-2 border-border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
            {/* Order Summary Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 border-b-2 border-border">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                  Mã đơn hàng
                </span>
                <span className="text-sm md:text-base font-black italic">#GP-2025-8392</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">Ngày đặt</span>
                <span className="text-sm md:text-base font-black italic">28/12/2025</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                  Tổng cộng
                </span>
                <span className="text-sm md:text-base font-black italic text-primary">1.200.000₫</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase">
                  Thanh toán
                </span>
                <span className="text-sm md:text-base font-black italic uppercase">Visa •••• 4242</span>
              </div>
            </div>

            {/* Products List */}
            <div className="flex flex-col px-8">
              <div className="flex items-center justify-between py-6 border-b border-border/50">
                <div className="flex items-start gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted border border-border">
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY_ZsaQIIuZP-yRY0iC2XTXEn4gRNOV9OSzTqnjWWtIGU5HvIaKZXQaHrEWtTeEM0UPej0a5pjpw4qAmSBV3xsSTmnVZkCz-7f-br75ruBzkciA1opS3SbRCeUuwrfi6bmHuWsYzItwhoqLVI44V8y30yOYJISXs9qtAqXc1Lrfi3ppOPHr04dczI1JwRe9hn2VMrSBAD0aV3-sxb2LTo2WbWXk0dYKGQSO6wcoM8Xm1sVZ8gXAAxhRNICaLWA7_VwJ8jqHVoe9zE"
                      alt="MotoGuard"
                      width={80}
                      height={80}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="text-sm font-black uppercase">MotoGuard Pro X1</h4>
                    <p className="text-[10px] font-bold text-muted-foreground">Version 2025 • Black Matte</p>
                    <div className="mt-2 inline-flex items-center rounded bg-muted px-2 py-0.5 text-[8px] font-black italic">
                      SỐ LƯỢNG: 1
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-base font-black">1.200.000₫</span>
                </div>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-muted/30 p-8 border-t-2 border-border">
              <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                Thông tin giao hàng
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-muted-foreground">Địa chỉ nhận hàng</p>
                  <p className="text-sm font-black italic">NGUYỄN VĂN A</p>
                  <p className="text-xs font-bold text-muted-foreground">123 STORM BREAKER, QUẬN 1</p>
                  <p className="text-xs font-bold text-muted-foreground">TP. HỒ CHÍ MINH, VIỆT NAM</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-muted-foreground">Phương thức vận chuyển</p>
                  <p className="text-sm font-black italic">SECURE EXPRESS (2-3 NGÀY)</p>
                  <p className="text-[10px] font-bold text-muted-foreground italic mt-2">Cần chữ ký khi nhận hàng.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Commitment Badges */}
          <div className="mt-8 grid w-full grid-cols-2 gap-4 sm:grid-cols-4 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
            <BadgeItem icon={<Check className="h-5 w-5" />} label="Xác nhận" />
            <BadgeItem
              icon={<Image src="/cardboard-box-stack.png" alt="box" width={20} height={20} className="opacity-50" />}
              label="Chuẩn bị"
            />
            <BadgeItem icon={<Shield className="h-5 w-5" />} label="Bảo hành" />
            <BadgeItem icon={<Replay className="h-5 w-5" />} label="Đổi trả" />
          </div>

          {/* Actions */}
          <div className="mt-12 flex w-full flex-col gap-4 sm:flex-row sm:justify-center animate-in fade-in slide-in-from-bottom-5 duration-700 delay-500">
            <Button className="h-14 min-w-[200px] text-lg font-black italic tracking-widest rounded-xl shadow-2xl shadow-primary/25">
              THEO DÕI ĐƠN HÀNG
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
            <Link href="/">
              <Button
                variant="outline"
                className="h-14 min-w-[200px] text-lg font-black italic tracking-widest rounded-xl border-2 bg-transparent"
              >
                TIẾP TỤC MUA SẮM
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

function BadgeItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-border p-4 text-center group hover:border-primary transition-colors">
      <div className="text-primary group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-[8px] font-black uppercase tracking-widest">{label}</span>
    </div>
  )
}
