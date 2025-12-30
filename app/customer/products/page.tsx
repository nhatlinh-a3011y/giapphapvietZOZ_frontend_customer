import {
  Filter,
  Star,
  ShoppingCart,
  Eye,
  Heart,
  X,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  List,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"
import Link from "next/link"

export default function ProductsPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Hero Header Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 lg:px-10 py-8">
        <div
          className="relative overflow-hidden rounded-[2rem] bg-cover bg-center h-[350px] lg:h-[450px] flex flex-col justify-end p-8 lg:p-16 group shadow-2xl"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(17,23,34,0) 0%, rgba(17,23,34,0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0P8gTTYek4RkuDAtPaTO4w57yZ9-GChpEwUjrfcvKPKyZKTXFuhHeOIMza1r8fj5cKXMbgXnIhUX21OSSb6EhFQ8pd7oQf7PXozILnjpTCzHWysU5SH1aJu2DfkW6T8bCfaXlk_M5tx4Neruh14qZO0Q3bnP5K_wEfb6QXYavYhRjdd5GLLOOZzvSQA6qfyE6T6twlgq2EsJ8xlm1Q4XFy9ax9PaaRbUwXxOXHbsibViszK3DEho9dwrZK1Wb_i4-fysECUDXkWU1")`,
          }}
        >
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-block px-4 py-1 text-[10px] font-black tracking-[0.2em] text-primary uppercase bg-primary/10 rounded-full border border-primary/20 backdrop-blur-md">
              Công nghệ bảo mật 4.0
            </span>
            <h1 className="text-white text-4xl lg:text-6xl font-black leading-[1.1] tracking-tight">
              Thiết bị chống trộm <br />
              <span className="text-primary italic">Xe máy thông minh</span>
            </h1>
            <p className="text-slate-300 text-lg max-w-xl font-medium leading-relaxed">
              Bảo vệ tài sản của bạn với công nghệ định vị GPS và khóa thông minh Smartkey. An toàn tuyệt đối, tin cậy
              trên mọi hành trình.
            </p>
            <div className="flex gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 font-black rounded-2xl shadow-xl shadow-primary/25">
                Xem sản phẩm bán chạy
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <nav className="w-full max-w-[1440px] mx-auto px-4 lg:px-10 py-4">
        <div className="flex items-center text-xs font-bold uppercase tracking-widest text-muted-foreground gap-3">
          <Link href="/" className="hover:text-primary transition-colors">
            Trang chủ
          </Link>
          <span className="text-muted-foreground/30">/</span>
          <span className="text-foreground">Sản phẩm</span>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-10 py-12 flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-72 shrink-0 space-y-12">
          <div className="flex items-center justify-between border-b border-border pb-6">
            <h3 className="text-lg font-black flex items-center gap-3 uppercase tracking-tight">
              <Filter className="h-5 w-5 text-primary" />
              Bộ lọc
            </h3>
            <Button variant="link" size="sm" className="text-muted-foreground font-bold hover:text-primary p-0">
              Xóa tất cả
            </Button>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Danh mục</h4>
            <div className="space-y-3">
              {["Khóa Smartkey", "Định vị GPS", "Khóa đĩa báo động", "Bộ điều khiển từ xa"].map((category) => (
                <div key={category} className="flex items-center gap-3 group">
                  <Checkbox id={category} className="h-5 w-5 rounded-md border-2 border-border" />
                  <label
                    htmlFor={category}
                    className="text-sm font-bold text-muted-foreground cursor-pointer group-hover:text-foreground transition-colors"
                  >
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Khoảng giá</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-black">
                <span className="bg-muted px-3 py-1.5 rounded-lg border border-border">200k</span>
                <span className="text-muted-foreground">-</span>
                <span className="bg-muted px-3 py-1.5 rounded-lg border border-border">5tr+</span>
              </div>
              <div className="relative h-1.5 bg-muted rounded-full">
                <div className="absolute left-0 w-2/3 h-full bg-primary rounded-full"></div>
                <div className="absolute left-[66%] -translate-x-1/2 top-1/2 -translate-y-1/2 h-5 w-5 bg-background border-4 border-primary rounded-full shadow-lg cursor-pointer hover:scale-125 transition-transform"></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Tính năng</h4>
            <div className="space-y-3">
              {["Chống nước IP67", "Điều khiển qua App", "Cảnh báo va chạm"].map((feature) => (
                <div key={feature} className="flex items-center gap-3 group">
                  <Checkbox id={feature} className="h-5 w-5 rounded-md border-2 border-border" />
                  <label
                    htmlFor={feature}
                    className="text-sm font-bold text-muted-foreground cursor-pointer group-hover:text-foreground transition-colors"
                  >
                    {feature}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-muted/50 border border-border flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <h5 className="font-black text-sm uppercase tracking-tight">Bảo hành 12 tháng</h5>
              <p className="text-muted-foreground text-xs leading-relaxed font-medium">
                Cam kết lỗi 1 đổi 1 trong vòng 30 ngày đầu tiên cho mọi sản phẩm.
              </p>
            </div>
            <Link href="#" className="text-primary text-xs font-black hover:underline uppercase tracking-widest">
              Xem chính sách
            </Link>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="flex-1 flex flex-col gap-8">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-black uppercase tracking-tight">Danh sách sản phẩm</h2>
              <p className="text-muted-foreground text-sm font-bold">(Đang hiển thị 12 thiết bị an ninh)</p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden h-10 px-4 font-bold border-2 rounded-xl bg-transparent"
              >
                <Filter className="h-4 w-4 mr-2" />
                Lọc
              </Button>
              <div className="relative flex-1 sm:flex-initial">
                <select className="h-10 w-full bg-background border-2 border-border rounded-xl px-4 text-sm font-bold appearance-none outline-none focus:border-primary pr-10">
                  <option>Mới nhất</option>
                  <option>Giá: Thấp đến Cao</option>
                  <option>Giá: Cao đến Thấp</option>
                  <option>Bán chạy</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
              <div className="hidden sm:flex bg-muted p-1 rounded-xl border border-border gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-background shadow-sm">
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground">
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          <div className="flex flex-wrap gap-3">
            <Badge
              variant="secondary"
              className="flex items-center gap-2 bg-primary/10 text-primary border-2 border-primary/20 px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest"
            >
              Định vị GPS
              <X className="h-3 w-3 cursor-pointer hover:text-foreground" />
            </Badge>
            <Badge
              variant="outline"
              className="flex items-center gap-2 bg-muted/50 border-2 border-border px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest"
            >
              Giá: 200k - 5tr
              <X className="h-3 w-3 cursor-pointer hover:text-primary" />
            </Badge>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuA3nHokhk839hhCcu3YrcG1I5tvmQuFzsy5kKVHyAHNUxcYhFbKxUiAmQ1Xp2FwtMfwaEw6CnBaeO8YLgeBShfRKhXXrByHL39MbJvk3PyTVxuzhturleTmDYIKQ1SaoIy-hZdEOdxiITphsC78eil3Z6B04iBreviUNF4Y0OsHag494mapR1hAqNpoUL9ynJnZXlpSZoV5wVHZzCxJ2wAX1y2aJjya2yFpZph5aEbiTmgP17OAMlmhthlPYFOrYJf7C8Drn67b7XKO"
              title="Thiết Bị Định Vị GPS 4G MotoSafe Pro S1"
              price="1.450.000₫"
              oldPrice="1.890.000₫"
              badge="Hot"
              rating={4.8}
              reviews={128}
            />
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuC0SHoqHHfpqXh-rCRqRDcFOKXPicmti7sbc6iWMIdn3ez9lI_81VmrbkyhLwqkCe6_gWEkRO89O18w9A5Rx7GWmzCBgQGq_yJVFVF_SEYEcXhRl8X-mTCCOZq-6R2s8sJ_wKQE5-83UO2ktKLukJJPEgr8IHZLroP1foQ0O8FWi5Ju-pXZ8NYCrsHtnZAFQKooy_ycaANH_EEJZJETnVkn5l3AoaFWphZksk3CYOXCDNhJv3VaEJL7ZVUa5dkDd6xPuwl0_-u-sckP"
              title="Bộ Khóa Smartkey Honda Chính Hãng Version 3.0"
              price="3.200.000₫"
              rating={5}
              reviews={56}
            />
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuB3VOGxb-hGLKvM0Bo7Q-Qsh_5i1zy48MDZ-ifPMludXXNBRY7610U5d9V6zo44rLrUfmsKIIzVkUHbBPGwNXOn7VcpmLsOO5e7bsLE5hTRVNUqYHxxzZwf7tNVhlr5Cw6pGe_rX97cJYRWEHjh9qzZIRh9hj075dhUj8tSqmLUiHzWtUbowrJbqftJicvGIAL1vXTNUgKeK17XBjlOrEw25lqTjT8YkkJBmQJjLMSlOmtcSM6pIj5iS60KtiXRDyFyWfMhtNZvFhS8"
              title="Khóa Đĩa Báo Động Chống Cắt Kinbar Alarm"
              price="420.000₫"
              oldPrice="550.000₫"
              badge="New"
              rating={4.2}
              reviews={24}
            />
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuDzwHCS8Jw5GTFu8rvryTI3eqC-ZFChSXWpmlMQ2oSQwYHpIwpxnvGT7aLotugRYcUgf_QwOpcH35kv4YQTDF7OEw4lZ9mpdX12wQPehiYIw1SrQ6NXYHX7HnGtTdyFvhUtbNXn3kSltCyuiJoKcGeyKIXqeDoOQ2eaj62syHIYxc9r47TNqgQX3C6fKMR7UL7tEagXYj28_3lla-y8Xzd3U8FHOyzDyZzkySCP5dLF1OL-vvOY3g2TfzS-iuUTVTWHKKVnJKv1as9F"
              title="Bộ Điều Khiển Từ Xa Hyperion Tích Hợp"
              price="950.000₫"
              rating={5}
              reviews={89}
            />
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBNve5fRbj60md89Z9d5y7h7_-dGp6kYZ4jsdigpFHIuIXVQf_fjglsBN2wpBcrBldXVqxAQX57Ez9qU3Yu9xCxo4pIOyaMPLOGqqvY5iqhzGbnk4WQBRxCPu094APKOjLFE1VvuuuHUVcYMFuZjOJ7gYGaU9jERaYVnBM37y1DX-c-gKOW-Un0j0YONdjiLw_uF_CclVq-Uy3oa1ZLNh3QDdEr1f8_vC88EnnOszYI57vUEYtogsUdmTj7Aeg2dLIZBtNOv_hPuyic"
              title="Cảm Biến Rung Động High-Sensitive S2"
              price="350.000₫"
              rating={4.5}
              reviews={15}
            />
            <ProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuAvOnYnuyK835wko2crXFDNFxpQCc4X8kyZeKHXe3ToZECtF0OCtOlSuUwsH2AkMLMP_nO-BbCvRToetOsnV1CWWzu827ZKbmg559lnBxgAWBnQC-_PPMqxzzua_GEkQfC57RHkpwMWJh1ZzWshzJLwUWXvWGvNfp8Hm5hvJj7FRLpACQrTDUsZhN-hQWe-nwYSvIrv8xZD6ffa9BjlNBYgJjhKRJP6NaSxJ8--H4LUNGXaX_LyT3O9t27HMOX_KyylY31bclUUMNRZ"
              title="Gói Phần Mềm Theo Dõi Hạm Đội Xe"
              price="1.200.000₫"
              badge="Best Seller"
              rating={5}
              reviews={210}
            />
          </div>

          {/* Pagination */}
          <div className="mt-16 flex flex-col items-center gap-6">
            <p className="text-muted-foreground text-xs font-black uppercase tracking-widest">
              Đang hiển thị 6 trên 32 sản phẩm
            </p>
            <div className="w-full max-w-sm h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="w-1/4 h-full bg-primary rounded-full shadow-[0_0_10px_rgba(17,82,212,0.5)]"></div>
            </div>
            <Button
              variant="outline"
              className="h-14 px-10 border-2 font-black text-sm uppercase tracking-widest rounded-2xl bg-transparent hover:bg-primary hover:text-white transition-all group"
            >
              Xem thêm sản phẩm
              <ChevronDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

function ProductCard({
  image,
  title,
  price,
  oldPrice,
  badge,
  rating,
  reviews,
}: {
  image: string
  title: string
  price: string
  oldPrice?: string
  badge?: string
  rating: number
  reviews: number
}) {
  return (
    <div className="group bg-card rounded-[2.5rem] border border-border hover:border-primary/50 overflow-hidden flex flex-col transition-all hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] relative">
      {badge && (
        <div className="absolute top-4 left-4 z-10">
          <Badge
            className={`font-black uppercase text-[10px] tracking-widest px-3 py-1 rounded-full shadow-lg ${
              badge === "Hot" ? "bg-red-500" : badge === "New" ? "bg-blue-500" : "bg-primary"
            }`}
          >
            {badge}
          </Badge>
        </div>
      )}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 duration-300">
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-2xl shadow-xl bg-background/80 backdrop-blur"
        >
          <Eye className="h-5 w-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="h-10 w-10 rounded-2xl shadow-xl bg-background/80 backdrop-blur text-red-500"
        >
          <Heart className="h-5 w-5" />
        </Button>
      </div>
      <div className="h-56 overflow-hidden bg-muted relative p-8 flex items-center justify-center">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={350}
          height={250}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      <div className="p-8 flex flex-col flex-1 gap-4">
        <div className="flex items-center gap-1.5">
          <div className="flex text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < Math.floor(rating) ? "fill-current" : "text-muted-foreground/30"}`}
              />
            ))}
          </div>
          <span className="text-muted-foreground text-xs font-black ml-1">({reviews})</span>
        </div>
        <h3 className="text-lg font-black leading-tight tracking-tight group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            {oldPrice && <span className="text-xs text-muted-foreground line-through font-bold">{oldPrice}</span>}
            <span className="text-2xl font-black text-primary tracking-tight">{price}</span>
          </div>
          <Button
            size="icon"
            className="h-12 w-12 rounded-2xl shadow-xl shadow-primary/20 hover:scale-110 transition-transform"
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
