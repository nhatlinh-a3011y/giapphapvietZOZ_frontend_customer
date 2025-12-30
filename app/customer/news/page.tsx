import { Search, Calendar, ArrowRight, SortAsc } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

const articles = [
  {
    title: "5 Dấu hiệu nhận biết xe máy của bạn đang trong tầm ngắm",
    desc: "Kẻ gian thường theo dõi mục tiêu trước khi ra tay. Hãy nắm bắt những dấu hiệu quan trọng này để phòng tránh rủi ro mất mát tài sản quý giá của bạn.",
    date: "20/10/2023",
    author: "Minh Tuấn",
    tag: "Cảnh báo",
    tagColor: "bg-red-500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAg3TwemCcxt-YsRYV2p8ESHL8cfDmfeALpcOaJWbTvbCUDAhKB0PNDx7Aklc4DzqeQKt64WD8J9kHcb468REGTRDB8e29nbM_wBg9ONP-z-LZIArNDl9GQHz60fCCxA39QCiQuZfkoTUX3m6UI2QQXzeEBFK6E4dyUyTjYEjBG9bVIx0Q6d2uG7_u_UJRM0-9tm0DpT8pimeYBcucjqqrvVNtpcbhT53zB-vC5Bp7QnyRLStdM-xr2sb_SjvWzGh6lYnuBuiZOo-Nz",
  },
  {
    title: "Hướng dẫn tự lắp đặt thiết bị định vị GPS tại nhà",
    desc: "Tiết kiệm chi phí lắp đặt với hướng dẫn chi tiết từng bước. Bạn chỉ cần bộ dụng cụ cơ bản và 30 phút để hoàn thành việc bảo vệ chiếc xe.",
    date: "18/10/2023",
    author: "Kỹ thuật viên",
    tag: "Hướng dẫn",
    tagColor: "bg-primary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8WuAdPZTY96__XoyDPSd5qBsNQqnaTiH1zenkjzOOttOj-_8xlv9gqQ044hS4GqzC6BMYp7Y5Tf5amXOESnR6lKkMq88z7DXrXb1umHVuPgK7SnpRdI8ey1-Guti4tAz2ys-v_HX9AyezX_yYkr-_4Fxq1pSEu5nZ-1gByo484PL2tGjyxFeuo17bITWUq5bNonZwqzAuNJ3WdVytwnmB17na3dex_8tbge-8qYMamblqD0PofbJb1stnz1ABlS2a4Sw0G2eoE1iA",
  },
  {
    title: "Ra mắt dòng khóa chống trộm thông minh thế hệ 4.0",
    desc: "Công nghệ nhận diện chủ xe tự động, chống cắt phá và báo động qua điện thoại. Khám phá những tính năng đột phá của dòng sản phẩm mới nhất.",
    date: "15/10/2023",
    author: "Ban biên tập",
    tag: "Sản phẩm mới",
    tagColor: "bg-green-600",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIjy3cTQ3Z1qE_d38x7R5S7Co-vmrP9M8UNUuSzzIielup_yBUKbOJQPBlKIa9WccjE3grwIRGu-EEiTymyFvGHDa_To-0o368dm0tjnwV6UlGxXx5O4JTRlfAAgLISHHLlyyMrPaoSSLTvd9eh4Qy746rSUwPrCtZhfegTRChRSPTO3Wz4DiiPQHMduK0ujndJSbDjr5iBEIL33Vi4bhE52jKLSLDFLpFm3PwjCTwVQyUJFEFDKNIPrm-m88Bjtdes6dH85FfFJGS",
  },
]

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 bg-slate-950 overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv9evz_M2Op-L3TUTJaAZQ4BmtodeZq29glA51vpixdmm01A3_VgjhTdbZLrsqbJgfPPVFEgxOKjuthX-POFPy-Cp0Fov1jHI52tbAIaBbmdEvFvRifdHTS8QIkrnZOFzdyJe7tg-TUNthx0qrjuluWaj-mlJH-JRQ2dEilLA2uwlYXU4GlXC71PWARQu4DUu7MSRLudAIyQp_xjOHNept6zprF-lQNKnmdiN8sTnHuLfbY97frQZQdwW07oAXAct05WxLR7D4C3G8"
            alt="News Hero"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center space-y-8">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary text-xs font-black uppercase tracking-[0.2em] mb-4 border border-primary/30 italic">
            Blog & Kiến Thức
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase italic leading-tight tracking-tighter text-white">
            Tin tức & Kiến thức <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-500 to-primary">
              chống trộm xe máy
            </span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium">
            Cập nhật các giải pháp bảo vệ tài sản, hướng dẫn lắp đặt và mẹo an toàn mới nhất từ chuyên gia an ninh.
          </p>
          <div className="max-w-xl mx-auto relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              className="h-16 pl-12 pr-32 rounded-2xl bg-white/10 backdrop-blur-md border-white/10 text-white placeholder-muted-foreground focus-visible:ring-primary shadow-2xl"
              placeholder="Tìm kiếm bài viết, hướng dẫn..."
            />
            <Button className="absolute right-2 top-2 bottom-2 font-black uppercase italic tracking-widest px-6 rounded-xl">
              Tìm kiếm
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Articles List */}
          <main className="lg:col-span-8 space-y-12">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-border">
              {["Tất cả", "Mẹo an toàn", "Hướng dẫn lắp đặt", "Tin tức sản phẩm", "Cảnh báo trộm cắp"].map(
                (tag, idx) => (
                  <Button
                    key={idx}
                    variant={idx === 0 ? "default" : "outline"}
                    className="rounded-xl px-6 font-bold uppercase italic h-10 shrink-0"
                  >
                    {tag}
                  </Button>
                ),
              )}
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black uppercase italic tracking-tight border-l-4 border-primary pl-4">
                Bài viết mới nhất
              </h2>
              <div className="flex items-center gap-2 text-xs font-black uppercase italic text-muted-foreground hover:text-primary transition-all cursor-pointer">
                Sắp xếp: Mới nhất <SortAsc className="h-4 w-4" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {articles.map((article, idx) => (
                <article
                  key={idx}
                  className="group bg-card border border-border rounded-[2rem] overflow-hidden hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5 flex flex-col h-full"
                >
                  <div className="relative h-56 overflow-hidden">
                    <span
                      className={`absolute top-4 left-4 ${article.tagColor} text-white text-[10px] font-black uppercase italic tracking-widest px-3 py-1 rounded shadow-xl z-10`}
                    >
                      {article.tag}
                    </span>
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-8 flex flex-col flex-1 gap-4">
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase italic tracking-widest text-muted-foreground">
                      <Calendar className="h-3 w-3" /> {article.date} • {article.author}
                    </div>
                    <h3 className="text-xl font-black uppercase italic leading-tight group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">{article.desc}</p>
                    <div className="mt-auto pt-4 border-t border-border flex items-center gap-2 text-sm font-black uppercase italic text-primary hover:gap-4 transition-all cursor-pointer">
                      Đọc tiếp <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <nav className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="rounded-xl bg-transparent">
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </Button>
                <Button variant="default" className="rounded-xl w-10 h-10 font-black italic">
                  1
                </Button>
                <Button variant="outline" className="rounded-xl w-10 h-10 font-black italic bg-transparent">
                  2
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl bg-transparent">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </nav>
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-12 h-fit sticky top-32">
            <div className="p-8 rounded-[2rem] bg-muted/30 border border-border space-y-6">
              <h3 className="text-xl font-black uppercase italic border-l-4 border-primary pl-4">Chuyên mục</h3>
              <div className="flex flex-col gap-4">
                {[
                  { name: "Cảnh báo trộm cắp", count: 12 },
                  { name: "Hướng dẫn kỹ thuật", count: 8 },
                  { name: "Mẹo bảo vệ xe", count: 15 },
                  { name: "Tin tức MotoSafe", count: 20 },
                  { name: "Video clip thực tế", count: 6 },
                ].map((cat, idx) => (
                  <div key={idx} className="flex justify-between items-center group cursor-pointer">
                    <span className="text-sm font-bold uppercase italic text-muted-foreground group-hover:text-primary transition-all">
                      {cat.name}
                    </span>
                    <span className="text-[10px] font-black italic bg-muted px-2 py-1 rounded-lg border border-border">
                      {cat.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/20 space-y-6">
              <h3 className="text-xl font-black uppercase italic border-l-4 border-primary pl-4">Hỗ trợ khẩn cấp</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                Phát hiện mất xe hoặc gặp sự cố với thiết bị? Liên hệ ngay với đội ngũ kỹ thuật 24/7 của chúng tôi.
              </p>
              <Button className="w-full h-14 rounded-2xl font-black uppercase italic tracking-widest shadow-xl shadow-primary/20">
                Hotline: 1900 6000
              </Button>
            </div>

            <div className="relative rounded-[2rem] overflow-hidden aspect-video group cursor-pointer border border-border shadow-2xl">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7HVRK5qINIytMxZY-vB0bZnqsBxGtcbspItUyB9hyHSiLbi8RZR23HbtP2EOip_EMBbykZWdeNSx3CRzxxK89DYJi04KiTAKn2vcKMPn40duBMLuwY7Xt-BAW-OnxinqxTHwFaomf7NXSyjalY3wnpmFc8tEKQFa7Z6m70Pp7MNW4WNK-Kfb0z-U0bd7fDXu9zpwloFiqP4Ix8PGeMTVgBWqX9P9X9BJWonk3umAmDeu1CFjKDFqK68YNF6FTt1DVgWef2t-ziSuY"
                alt="Ads"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-all" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform">
                  <ArrowRight className="h-6 w-6" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
