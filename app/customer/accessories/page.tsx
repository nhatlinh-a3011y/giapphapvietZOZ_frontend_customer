import { ArrowRight, Filter, ChevronDown, Heart, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

const accessories = [
  {
    id: 1,
    name: "Remote nhận diện chủ xe (FOB) - Thế hệ 2",
    price: "350.000₫",
    oldPrice: "450.000₫",
    category: "Fox S",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEvhwyS4v4DiFGiQ7U4oU0VZFGHRC2R0SYOLjINIauLzFL7kw6AqoeviWxksNq7ujN2EjgKkXYEkIjxRvvOjII99O7jmV5BcI6vdUWjtZ2910yhmwBIXwjkXSUDBg6Pis6cxB7iDBTa7GvAwFeWe5dlT81nU4yrmuPbtVbdEXea3RVGOl08gD-Kj-R7fAOus8y7YjvIYeyTMCgFAGKyA0T3gF0JG9MPROnwY0xq5d6hwyBW13OCOeYS6jEPssoF2dIdnKVi1VOebrm",
    status: "Còn hàng",
  },
  {
    id: 2,
    name: "Module cảm biến rung 3D siêu nhạy",
    price: "180.000₫",
    category: "Smartkey",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCluvRkAzP1aKk1E01RSQJjJcZieyR8bH6ioBJS1pigYTDPCuaJgVLWAKSR0bmKN4f_y5ldn8WsULngLTvJ1t1bebHYJfO9p7bzbqDaBIOxe1m24LORQpzvw1dOwf-EVGcLDTkCvR_wnSW68AAx9_BIJT9uDwwRTVJV2GKIlmbPzdmNhtLzJw5K-m3qjTC8JXIEhCqh5TlLOFMxDjoAZ3j5mGQRv_QT8Y_GUtY29dF3u66APDm5Peyo5r-JznlDHozx6pFLxccXGVpt",
    status: "Còn hàng",
  },
  {
    id: 3,
    name: "Cáp chống cắt cao cấp cho Fox S",
    price: "120.000₫",
    category: "Phụ kiện",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ02Dao7LPYzaxquKuw9DNOpglzE1-tboNVuCPF85WVqbd8SzG7DO1rB8rHvxLecj0m9H3m52HiznxYDUFbVaNJll1sG0KedHFrmwHwzMVeS3osV0DSepr3kcTzB0IshQqnHELZx9dI6Fv361v0imMYwOla0zU-kzcgBpTcaQuKS24s0NmWprjZU0LOQlFaIaK9l4_-yMlzMWNili6fWdH2Y5SbtaM3uNsUGJ_vanogZfCtCFTaFB55KdIbZPvXO9Ix3n26On18xyr",
    status: "Còn hàng",
  },
  {
    id: 4,
    name: "Pin dự phòng Lithium cho thiết bị GPS",
    price: "250.000₫",
    category: "Pin & Sạc",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEvhwyS4v4DiFGiQ7U4oU0VZFGHRC2R0SYOLjINIauLzFL7kw6AqoeviWxksNq7ujN2EjgKkXYEkIjxRvvOjII99O7jmV5BcI6vdUWjtZ2910yhmwBIXwjkXSUDBg6Pis6cxB7iDBTa7GvAwFeWe5dlT81nU4yrmuPbtVbdEXea3RVGOl08gD-Kj-R7fAOus8y7YjvIYeyTMCgFAGKyA0T3gF0JG9MPROnwY0xq5d6hwyBW13OCOeYS6jEPssoF2dIdnKVi1VOebrm",
    status: "Liên hệ",
  },
]

export default function AccessoriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative w-full py-12 lg:py-24 overflow-hidden border-b border-border bg-slate-950">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDja0j0DXDQxMpDUXsPh0Jp4FYAm5hhSKtUfc6QivMRy-7OFqVNnCi5k3LTfQG7DSiYznSVNZRSk37IlNbEaiPHOJk6FKntJ0C9sPa-uCm0PVVW2n-5Zzjzx-eS7xVOWgnjiYXkzrH3CL1HbOzvtdin_ZV2DzhdVrhyWpXCHj1oVjt3VKJZYKcx4uXWoEqOWs5UHlduZpS0h-l7SethRNYz3g5e3NzBHxJmyOi6P0JZPA7s9DNSsq5V2jJhv8fLU7Ai4T5PocA8uwwE"
            alt="Accessories Hero"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-primary/20 border border-primary/30">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-[10px] font-black uppercase tracking-widest italic">
                Chính hãng 100%
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase italic leading-none tracking-tighter text-white">
              Phụ kiện chống trộm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                siêu bảo mật
              </span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed font-medium">
              Nâng cấp khả năng bảo vệ, tối ưu hiệu năng cho xế yêu của bạn với hệ sinh thái phụ kiện AntiTheft Moto
              chính hãng.
            </p>
            <Button size="lg" className="font-black uppercase italic tracking-widest px-8 group h-14">
              Khám phá ngay <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-all" />
            </Button>
          </div>
        </div>
      </section>

      {/* Main Grid Area */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="hidden lg:flex flex-col w-72 shrink-0 gap-10 sticky top-32 h-fit">
            <div className="space-y-6">
              <h3 className="text-xl font-black uppercase italic border-l-4 border-primary pl-4">Danh mục</h3>
              <div className="flex flex-col gap-3">
                {[
                  "Tất cả phụ kiện",
                  "Remote (FOB)",
                  "Dây nguồn & Cáp",
                  "Cảm biến bổ sung",
                  "Pin & Sạc",
                  "Giá đỡ thiết bị",
                ].map((cat, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      defaultChecked={idx === 0}
                      className="w-4 h-4 rounded border-border bg-muted text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <hr className="border-border" />

            <div className="space-y-6">
              <h3 className="text-xl font-black uppercase italic border-l-4 border-primary pl-4">Mức giá</h3>
              <div className="space-y-4">
                <div className="relative h-1.5 bg-muted rounded-full">
                  <div className="absolute h-full bg-primary rounded-full w-2/3" />
                  <div className="absolute w-5 h-5 bg-background border-2 border-primary rounded-full -top-1.5 left-2/3 shadow-xl cursor-pointer" />
                </div>
                <div className="flex justify-between text-xs font-bold uppercase italic text-muted-foreground">
                  <span>0đ</span>
                  <span>2.000.000đ</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden relative aspect-[3/4] group cursor-pointer border border-border">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmlRqPnlOZhzBJbkg5BjrOLHRtztjqt4v4RbIdRGXDKRZx3Oo61nLWCj8EBpsXFBOgfXsa0gYeNDasUHnbtYWSpelyWJ9EkXGvSlchXonAdD1tvfu1W9eLYzbxk-NDEeIZZnixezZp0Trvihc9B4a8GjAjcowlS-xlzRxxDH_7iHoAuVxn0FduEMnLcALkcRJmO-MyCVDo7lS0HEuVxP9Fkjn9h_-7Wv7XBQOpufPOQxkZPccdTljzCprk6uvXBs_XyBc3z2hfEXWL"
                alt="Promo"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] text-primary font-black uppercase italic mb-1">KHUYẾN MÃI</p>
                <h4 className="text-xl font-black uppercase italic text-white leading-tight mb-2">
                  Combo Chống Trộm Toàn Diện
                </h4>
                <p className="text-xs text-muted-foreground font-medium">
                  Giảm 15% khi mua trọn bộ thiết bị & phụ kiện
                </p>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1 space-y-8">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
                {["Tất cả", "Remote", "Dây nguồn", "Pin dự phòng", "Cảm biến"].map((item, idx) => (
                  <Button
                    key={idx}
                    variant={idx === 0 ? "default" : "outline"}
                    className="rounded-full px-6 font-bold uppercase italic h-10 shrink-0"
                  >
                    {item}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <Button variant="outline" className="lg:hidden bg-transparent">
                  <Filter className="h-4 w-4 mr-2" /> Lọc
                </Button>
                <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-xl border border-border cursor-pointer group">
                  <span className="text-xs text-muted-foreground font-bold uppercase italic">Sắp xếp:</span>
                  <span className="text-xs font-black uppercase italic">Phổ biến nhất</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-all" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {accessories.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex flex-col bg-card border border-border rounded-[2rem] overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5"
                >
                  <div className="relative aspect-square p-8 bg-slate-100 dark:bg-slate-900 flex items-center justify-center overflow-hidden">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={300}
                      height={300}
                      className="object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-700"
                    />
                    <Badge className="absolute top-6 left-6 bg-green-500/10 text-green-500 border border-green-500/20 font-black uppercase italic text-[10px] tracking-widest h-6">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse" />
                      {item.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-6 right-6 bg-background/50 backdrop-blur rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <span className="text-[10px] font-black uppercase italic tracking-[0.2em] text-primary">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-black uppercase italic leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex flex-col">
                        {item.oldPrice && (
                          <span className="text-xs text-muted-foreground line-through font-bold">{item.oldPrice}</span>
                        )}
                        <span className="text-2xl font-black italic tracking-tighter text-foreground">
                          {item.price}
                        </span>
                      </div>
                      <Button
                        size="icon"
                        className="h-12 w-12 rounded-2xl shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform"
                      >
                        <Plus className="h-6 w-6" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
