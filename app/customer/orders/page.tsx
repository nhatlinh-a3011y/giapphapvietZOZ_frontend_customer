import { Truck, CheckCircle2, Clock, Search, Printer, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"

export default function OrdersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans italic uppercase">
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-l-8 border-primary pl-8">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter">LỊCH SỬ ĐƠN HÀNG</h1>
            <p className="text-muted-foreground text-lg font-bold tracking-[0.1em]">
              QUẢN LÝ CÁC THIẾT BỊ BẢO VỆ CỦA BẠN.
            </p>
          </div>
          <Link href="/products">
            <Button className="h-14 px-8 text-lg font-black italic tracking-widest rounded-xl shadow-xl">
              MUA SẮM NGAY
            </Button>
          </Link>
        </div>

        {/* Filters & Controls */}
        <div className="flex flex-col lg:flex-row gap-6 mb-10">
          <div className="flex-1 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex gap-3 min-w-max">
              <Button size="sm" className="rounded-xl h-10 px-6 font-black italic">
                TẤT CẢ
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl h-10 px-6 font-black italic border-2 bg-transparent"
              >
                ĐANG XỬ LÝ
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl h-10 px-6 font-black italic border-2 bg-transparent"
              >
                ĐANG GIAO
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-xl h-10 px-6 font-black italic border-2 bg-transparent"
              >
                ĐÃ GIAO
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Input
                placeholder="TÌM ĐƠN HÀNG..."
                className="pl-12 h-12 w-64 bg-muted/50 border-2 border-border rounded-xl font-black italic"
              />
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
          {/* Left Column: Order List */}
          <div className="xl:col-span-8 space-y-6">
            <OrderItem
              id="#ORD-2025-8392"
              date="28/12/2025"
              status="ĐANG XỬ LÝ"
              price="1.250.000₫"
              items="2"
              color="text-blue-500"
              bg="bg-blue-500/10"
              icon={<Clock className="h-5 w-5" />}
            />
            <OrderItem
              id="#ORD-2025-8100"
              date="25/12/2025"
              status="ĐANG GIAO"
              price="850.000₫"
              items="1"
              color="text-orange-500"
              bg="bg-orange-500/10"
              icon={<Truck className="h-5 w-5" />}
            />
            <OrderItem
              id="#ORD-2025-7554"
              date="10/12/2025"
              status="ĐÃ GIAO"
              price="2.100.000₫"
              items="3"
              color="text-green-500"
              bg="bg-green-500/10"
              icon={<CheckCircle2 className="h-5 w-5" />}
            />
          </div>

          {/* Right Column: Mini Details */}
          <div className="xl:col-span-4 sticky top-28">
            <div className="rounded-[2.5rem] border-2 border-border bg-card p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-black bg-blue-500/10 text-blue-500 border border-blue-500/20 mb-3">
                    ĐANG XỬ LÝ
                  </span>
                  <h2 className="text-2xl font-black tracking-tight">CHI TIẾT ĐƠN HÀNG</h2>
                  <p className="text-[10px] text-muted-foreground font-black tracking-widest mt-1">#ORD-2025-8392</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Printer className="h-5 w-5" />
                </Button>
              </div>

              {/* Progress */}
              <div className="space-y-6 mb-10 pl-4 border-l-2 border-border">
                <div className="relative">
                  <div className="absolute -left-[17px] top-1 h-2 w-2 rounded-full bg-primary ring-4 ring-card"></div>
                  <p className="text-xs font-black">ĐANG XỬ LÝ TẠI KHO</p>
                  <p className="text-[10px] text-muted-foreground font-bold">28/12/2025 - 15:30</p>
                </div>
                <div className="relative opacity-30">
                  <div className="absolute -left-[17px] top-1 h-2 w-2 rounded-full bg-border ring-4 ring-card"></div>
                  <p className="text-xs font-black">XUẤT KHO</p>
                  <p className="text-[10px] text-muted-foreground font-bold">DỰ KIẾN: 29/12/2025</p>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between text-xs font-black">
                  <span className="text-muted-foreground">TẠM TÍNH:</span>
                  <span>1.250.000₫</span>
                </div>
                <div className="flex justify-between text-xs font-black">
                  <span className="text-muted-foreground">VẬN CHUYỂN:</span>
                  <span className="text-primary italic">MIỄN PHÍ</span>
                </div>
                <div className="pt-4 border-t-2 border-border flex justify-between items-end">
                  <span className="text-sm font-black tracking-widest text-muted-foreground">TỔNG CỘNG:</span>
                  <span className="text-3xl font-black text-primary tracking-tight">1.250.000₫</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full h-14 text-sm font-black italic border-2 rounded-xl group bg-transparent"
              >
                TRUY XUẤT HÓA ĐƠN
                <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function OrderItem({ id, date, status, price, items, color, bg, icon }: any) {
  return (
    <div className="bg-card rounded-2xl border-2 border-border p-6 hover:border-primary/50 transition-all group cursor-pointer shadow-lg hover:shadow-primary/5">
      <div className="flex flex-col sm:flex-row gap-6 justify-between sm:items-center mb-6">
        <div className="flex items-center gap-4">
          <div className={`h-12 w-12 rounded-xl ${bg} flex items-center justify-center ${color} shrink-0`}>{icon}</div>
          <div>
            <h3 className="text-lg font-black italic tracking-tight">{id}</h3>
            <p className="text-[10px] font-black text-muted-foreground tracking-widest">{date} - 14:30</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span
            className={`px-4 py-1 rounded-full text-[10px] font-black ${bg} ${color} border border-current/20 flex items-center gap-2`}
          >
            {status}
          </span>
          <span className="text-2xl font-black italic tracking-tighter">{price}</span>
        </div>
      </div>
      <div className="h-[2px] bg-border/50 mb-6"></div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-xl bg-muted border-2 border-border flex items-center justify-center relative">
            <Image src="/modern-tech-devices.png" alt="device" width={40} height={40} className="opacity-50" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-tight block">KHÓA CHỐNG TRỘM SMARTKEY...</span>
            <span className="text-[10px] font-black text-muted-foreground tracking-widest uppercase">
              {items} SẢN PHẨM
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          className="text-primary font-black italic text-sm group-hover:translate-x-1 transition-transform p-0 h-auto"
        >
          XEM CHI TIẾT <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
