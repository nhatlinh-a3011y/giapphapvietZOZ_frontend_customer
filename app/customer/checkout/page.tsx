import type React from "react"
import { ChevronRight, User, Truck, CreditCard, Banknote, Wallet, ShieldCheck, BadgeCheck, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Image from "next/image"
import Link from "next/link"

export default function CheckoutPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      <div className="container mx-auto px-4 lg:px-10 py-12 max-w-[1440px]">
        {/* Breadcrumbs */}
        <nav className="mb-12 flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground gap-3">
          <Link className="hover:text-primary transition-colors" href="/cart">
            Giỏ hàng
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground/30" />
          <span className="text-foreground italic">Thanh toán & Đặt hàng</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground/30" />
          <span className="opacity-30">Hoàn tất đơn hàng</span>
        </nav>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column: Forms */}
          <div className="lg:col-span-8 space-y-12">
            <div className="border-l-8 border-primary pl-8">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight uppercase">Thông tin thanh toán</h2>
              <p className="mt-4 text-muted-foreground text-lg font-medium leading-relaxed">
                Vui lòng điền đầy đủ thông tin để hệ thống bảo mật xử lý đơn hàng của bạn nhanh chóng nhất.
              </p>
            </div>

            {/* Section 1: Customer Info */}
            <section className="rounded-[2.5rem] border-2 border-border bg-card p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary/20"></div>
              <div className="mb-10 flex items-center gap-4 border-b-2 border-border pb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border-2 border-primary/20">
                  <User className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">1. Thông tin khách hàng</h3>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 font-bold">
                <div className="space-y-3">
                  <Label htmlFor="full-name" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Họ và tên <span className="text-primary">*</span>
                  </Label>
                  <Input id="full-name" placeholder="NGUYỄN VĂN A" className="h-14 bg-muted/30 border-2 rounded-xl" />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Số điện thoại <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="phone"
                    placeholder="09XX XXX XXX"
                    type="tel"
                    className="h-14 bg-muted/30 border-2 rounded-xl"
                  />
                </div>
                <div className="col-span-full space-y-3">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Email (Để nhận hóa đơn bảo mật)
                  </Label>
                  <Input
                    id="email"
                    placeholder="SUPPORT@MOTOSAFE.VN"
                    type="email"
                    className="h-14 bg-muted/30 border-2 rounded-xl"
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Shipping Info */}
            <section className="rounded-[2.5rem] border-2 border-border bg-card p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary/20"></div>
              <div className="mb-10 flex items-center gap-4 border-b-2 border-border pb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border-2 border-primary/20">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">2. Địa chỉ giao hàng</h3>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 font-bold">
                <div className="space-y-3">
                  <Label htmlFor="city" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Tỉnh / Thành phố <span className="text-primary">*</span>
                  </Label>
                  <select
                    id="city"
                    className="w-full rounded-xl border-2 border-border bg-muted/30 px-4 h-14 text-sm font-bold uppercase focus:border-primary outline-none transition-colors"
                  >
                    <option value="">Chọn Tỉnh/Thành</option>
                    <option value="hanoi">Hà Nội</option>
                    <option value="hcm">TP. Hồ Chí Minh</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="district" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Quận / Huyện <span className="text-primary">*</span>
                  </Label>
                  <select
                    id="district"
                    className="w-full rounded-xl border-2 border-border bg-muted/30 px-4 h-14 text-sm font-bold uppercase focus:border-primary outline-none transition-colors"
                  >
                    <option value="">Chọn Quận/Huyện</option>
                    <option value="q1">Quận 1</option>
                    <option value="q10">Quận 10</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="ward" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Phường / Xã <span className="text-primary">*</span>
                  </Label>
                  <select
                    id="ward"
                    className="w-full rounded-xl border-2 border-border bg-muted/30 px-4 h-14 text-sm font-bold uppercase focus:border-primary outline-none transition-colors"
                  >
                    <option value="">Chọn Phường/Xã</option>
                    <option value="p1">Phường Bến Nghé</option>
                  </select>
                </div>
                <div className="col-span-full space-y-3">
                  <Label htmlFor="address" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Địa chỉ cụ thể <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="address"
                    placeholder="SỐ NHÀ, TÊN ĐƯỜNG, TÒA NHÀ..."
                    className="h-14 bg-muted/30 border-2 rounded-xl"
                  />
                </div>
                <div className="col-span-full space-y-3">
                  <Label htmlFor="note" className="text-[10px] uppercase tracking-[0.2em] font-black">
                    Ghi chú đặc biệt (Tùy chọn)
                  </Label>
                  <Textarea
                    id="note"
                    placeholder="VÍ DỤ: GỌI TRƯỚC KHI GIAO, LẮP ĐẶT TẬN NƠI..."
                    className="bg-muted/30 border-2 rounded-xl resize-none min-h-[120px] font-bold p-4 uppercase"
                  />
                </div>
              </div>
            </section>

            {/* Section 3: Payment Methods */}
            <section className="rounded-[2.5rem] border-2 border-border bg-card p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary/20"></div>
              <div className="mb-10 flex items-center gap-4 border-b-2 border-border pb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border-2 border-primary/20">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight">3. Phương thức thanh toán</h3>
              </div>
              <RadioGroup defaultValue="cod" className="grid grid-cols-1 md:grid-cols-2 gap-6 font-bold uppercase">
                <PaymentMethodItem
                  id="cod"
                  value="cod"
                  icon={<Banknote className="h-6 w-6" />}
                  title="Tiền mặt (COD)"
                  description="Kiểm tra hàng trước khi thanh toán"
                />
                <PaymentMethodItem
                  id="bank"
                  value="bank"
                  icon={<CreditCard className="h-6 w-6" />}
                  title="Chuyển khoản"
                  description="Giảm ngay 2% khi chuyển khoản"
                />
                <PaymentMethodItem
                  id="momo"
                  value="momo"
                  icon={<Wallet className="h-6 w-6" />}
                  title="Ví MoMo"
                  description="Thanh toán nhanh qua mã QR"
                />
                <PaymentMethodItem
                  id="visa"
                  value="visa"
                  icon={<ShieldCheck className="h-6 w-6" />}
                  title="Visa / Master"
                  description="Thanh toán quốc tế bảo mật"
                />
              </RadioGroup>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-[2.5rem] border-2 border-border bg-card p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
              <h3 className="mb-8 text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <Lock className="h-6 w-6 text-primary" />
                Tóm tắt đơn hàng
              </h3>

              {/* Product Item */}
              <div className="mb-8 flex gap-6 border-b-2 border-border pb-8">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-border bg-background shadow-lg">
                  <Image
                    alt="Product"
                    fill
                    className="object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUQWALETU8jL5f3NvHGSFxC7wAgzCDbbCTDyFdATOTAyImUE-dknf6oI5EWMrRr7yG8saC3iKMH7Kh_PJ_wQ_T5h5-eewwCVyOZSutpubX8MNiogE44_IXEmivPZFK6HzVfxS1VPVnBnPaA1hHUOnPytRrTYuVJ-ZgtgKmR04G2gCYqtLBNPvYX1TO3ErX3OOBPcC21DZcOxH0Rctll7PSIdAXHRHM37ECWruzjIxohyYGFAETHIPRtwbVbhOtfhiqMUNlDslwPGx_"
                  />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-black text-white ring-4 ring-card">
                    1
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center gap-2">
                  <h4 className="text-sm font-black uppercase tracking-tight leading-tight">
                    Khóa chống trộm Smartkey v3 Premium
                  </h4>
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest bg-muted w-fit px-2 py-1 rounded-md">
                    Bản đặc biệt: 2025
                  </p>
                  <p className="font-black text-primary text-lg">1.250.000₫</p>
                </div>
              </div>

              {/* Calculations */}
              <div className="space-y-4 border-b-2 border-border pb-8 mb-8 font-bold uppercase tracking-widest text-[10px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tạm tính</span>
                  <span>1.250.000₫</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phí vận chuyển</span>
                  <span className="text-primary italic">MIỄN PHÍ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Giảm giá mã</span>
                  <span className="text-green-500">-50.000₫</span>
                </div>
              </div>

              <div className="flex items-end justify-between mb-10">
                <span className="font-black text-lg uppercase tracking-widest">Tổng cộng</span>
                <div className="text-right">
                  <span className="block text-4xl font-black text-primary tracking-tight">1.200.000₫</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">
                    (Đã bao gồm VAT)
                  </span>
                </div>
              </div>

              <Link href="/customer/checkout/success">
                <Button className="w-full h-16 text-xl font-black uppercase tracking-widest shadow-2xl shadow-primary/25 rounded-2xl group transition-all active:scale-95">
                  XÁC NHẬN ĐẶT HÀNG
                  <ChevronRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>

              <div className="mt-8 flex items-center justify-center gap-3 text-muted-foreground bg-muted/30 p-4 rounded-2xl border border-border">
                <ShieldCheck className="h-6 w-6 text-green-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Bảo mật SSL 256-bit</span>
              </div>

              {/* Trust Badges */}
              <div className="mt-10 flex justify-center gap-8 opacity-60">
                <div className="flex flex-col items-center gap-2">
                  <BadgeCheck className="h-8 w-8 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest">Chính hãng</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest">Bảo hành</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Truck className="h-8 w-8 text-primary" />
                  <span className="text-[8px] font-black uppercase tracking-widest">Giao nhanh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PaymentMethodItem({
  id,
  value,
  icon,
  title,
  description,
}: { id: string; value: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="relative flex items-center group">
      <RadioGroupItem value={value} id={id} className="peer sr-only" />
      <Label
        htmlFor={id}
        className="flex flex-1 items-center gap-5 cursor-pointer p-6 rounded-2xl border-2 border-border bg-card transition-all hover:border-primary peer-checked:border-primary peer-checked:bg-primary/5 shadow-sm hover:shadow-lg"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted group-hover:bg-primary/10 group-hover:text-primary transition-colors">
          {icon}
        </div>
        <div className="flex-1 space-y-1">
          <p className="font-black tracking-tight leading-none text-sm">{title}</p>
          <p className="text-[10px] text-muted-foreground font-medium lowercase tracking-normal">{description}</p>
        </div>
        <div className="h-6 w-6 rounded-full border-2 border-border flex items-center justify-center peer-checked:border-primary">
          <div className="h-3 w-3 rounded-full bg-primary opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
      </Label>
    </div>
  )
}
