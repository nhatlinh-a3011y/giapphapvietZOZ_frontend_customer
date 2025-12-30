import { ArrowLeft, Minus, Plus, Trash2, ArrowRight, Tag, ShieldCheck, RotateCcw, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      <div className="container mx-auto px-4 lg:px-10 py-12 max-w-[1440px]">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-12">
          <Link href="/" className="hover:text-primary transition-colors">
            Trang chủ
          </Link>
          <span className="text-muted-foreground/30">/</span>
          <span className="text-foreground">Giỏ hàng của bạn</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col gap-4 mb-16 border-l-8 border-primary pl-8">
          <h1 className="text-4xl lg:text-5xl font-black tracking-tight uppercase">Giỏ hàng của bạn</h1>
          <p className="text-muted-foreground text-lg font-medium">
            Bạn đang có{" "}
            <span className="text-foreground font-black underline decoration-primary decoration-4">02 sản phẩm</span>{" "}
            trong giỏ hàng bảo mật
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Product List */}
          <div className="lg:col-span-8 space-y-8">
            <div className="hidden md:grid grid-cols-12 border-b-2 border-border pb-6 px-6">
              <span className="col-span-6 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50">
                Sản phẩm an ninh
              </span>
              <span className="col-span-3 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 text-center">
                Số lượng
              </span>
              <span className="col-span-3 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 text-right">
                Tổng tiền
              </span>
            </div>

            <div className="space-y-6">
              <CartItem
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuA-wdnWz0-bqCpaxaUV6jsMlCYycrmiUAyInUvDYLQ-aN6CTynRuU5QTs-_llexBpFkuahfPwmatrIU1SlNTkU1QaIk0_nae6tNd0I6bEPR64yAC32sEJYUpgPS0M87RgXh2fSlDVnClbpiAev4umtuA8kY4NXZy7k-MJRmD1Y4A2nTn-0QW1bfly2IMdGsbyJQ1GpWfkozb_egJLaYsOUrWzZoERzQ4Y9gvASuxbz3QkkfL-WCdd93TBMoXZkxcliEOOsZLkNVIFGZ"
                title="Khóa chống trộm Smartkey V2 Premium"
                details="Màu sắc: Titan Black | Bảo hành: 24 tháng chính hãng"
                price="1.200.000₫"
                quantity={1}
              />

              <CartItem
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDMJzP6ptES15W0KvvSS-6s8XgSZ2qnzpRYOdCu3vwg9gWeqMVBapi2lVGeVIUF33igQZSJ1AxVVTGouEsRfN9yu9_LnXuFKa5DDDkWWyTXP8fI-DVbayWwV5BkbQM8vCcEZxHsUQJwwy0epbEpLs-XDxhkJPS14YG2FKbTXGPf0_EiM3likY0yWHivMpLLGP7-F9fdBGdHSwIddb21lXZTXBLkRVvX-ZRLASxTTdkcQeBg0nYD5JU9WdQ6jJTFRI7Jv9ks2s6V3eC5"
                title="Định vị GPS 4G MotoSafe Pro S1"
                details="Phiên bản: 2025 | Pin: 5000mAh Lithium"
                price="850.000₫"
                quantity={1}
              />
            </div>

            <div className="mt-12">
              <Link href="/products">
                <Button
                  variant="ghost"
                  className="text-primary hover:text-primary-hover font-black uppercase tracking-widest p-0 group"
                >
                  <ArrowLeft className="h-5 w-5 mr-3 group-hover:-translate-x-2 transition-transform" />
                  TIẾP TỤC MUA SẮM
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-card rounded-[2.5rem] border-2 border-border p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
              <h3 className="text-2xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-primary" />
                Đơn hàng
              </h3>

              <div className="space-y-5 border-b-2 border-border pb-8 mb-8 font-bold">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Tạm tính</span>
                  <span>2.050.000₫</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Phí vận chuyển</span>
                  <span className="text-green-500 uppercase tracking-widest text-[10px]">MIỄN PHÍ</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Giảm giá</span>
                  <span className="text-green-500">-50.000₫</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-10">
                <span className="font-black text-lg uppercase tracking-widest">Tổng tiền</span>
                <div className="text-right">
                  <span className="text-4xl font-black text-primary tracking-tight block">2.000.000₫</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">
                    (Đã bao gồm VAT)
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                  Mã ưu đãi
                </label>
                <div className="flex gap-3">
                  <Input placeholder="NHẬP MÃ" className="h-12 bg-muted/50 border-2 font-bold uppercase" />
                  <Button variant="secondary" className="h-12 px-6 font-black uppercase tracking-widest">
                    ÁP DỤNG
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-500/10 p-3 rounded-xl border border-green-500/20">
                  <Tag className="h-4 w-4" />
                  <span>Mã "MOTOSAFE" (-50K)</span>
                  <button className="text-muted-foreground hover:text-destructive underline ml-auto">HỦY</button>
                </div>
              </div>

              <Link href="/customer/checkout">
                <Button className="w-full h-16 text-lg font-black uppercase tracking-widest shadow-2xl shadow-primary/25 rounded-2xl group">
                  THANH TOÁN NGAY
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>

              <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t-2 border-border">
                <div className="flex flex-col items-center text-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground leading-tight">
                    BẢO MẬT TUYỆT ĐỐI
                  </span>
                </div>
                <div className="flex flex-col items-center text-center gap-3">
                  <RotateCcw className="h-6 w-6 text-primary" />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground leading-tight">
                    30 NGÀY ĐỔI TRẢ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartItem({
  image,
  title,
  details,
  price,
  quantity,
}: { image: string; title: string; details: string; price: string; quantity: number }) {
  return (
    <div className="group grid grid-cols-1 md:grid-cols-12 gap-6 bg-card hover:bg-muted/30 rounded-[2rem] p-6 border-2 border-border/50 transition-all items-center hover:shadow-xl">
      <div className="md:col-span-6 flex items-center gap-6">
        <div className="shrink-0 relative h-24 w-24 md:h-32 md:w-32 rounded-3xl overflow-hidden border-2 border-border bg-background shadow-lg">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-black text-xl leading-tight uppercase tracking-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm font-medium">{details}</p>
          <Badge
            variant="secondary"
            className="w-fit bg-green-500/10 text-green-500 border border-green-500/20 font-black uppercase text-[10px] tracking-widest px-3 py-1"
          >
            SẴN HÀNG
          </Badge>
        </div>
      </div>

      <div className="md:col-span-3 flex justify-center">
        <div className="flex items-center rounded-2xl border-2 border-border bg-background overflow-hidden shadow-sm">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-none hover:bg-muted">
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center text-lg font-black">{quantity}</span>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-none hover:bg-muted">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-8">
        <span className="text-2xl font-black tracking-tight text-primary">{price}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-12 rounded-2xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 border-2 border-transparent hover:border-destructive/20 transition-all"
        >
          <Trash2 className="h-6 w-6" />
        </Button>
      </div>
    </div>
  )
}
