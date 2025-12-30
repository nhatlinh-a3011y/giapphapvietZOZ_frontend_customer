import type React from "react"
import {
  ShieldCheck,
  MapPin,
  Smartphone,
  Lock,
  BatteryCharging,
  Droplets,
  Zap,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  Phone,
  Settings,
  Shield,
  Star,
  Quote,
  CheckCircle,
  Truck,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-28">
        <div className="absolute top-0 right-0 -z-10 w-full h-full bg-gradient-to-b from-primary/5 to-transparent"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto lg:mx-0">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                Công nghệ 2025 mới nhất
              </span>
            </div>
            <h1 className="text-4xl lg:text-7xl font-black leading-[1.1] tracking-tight">
              Giải pháp chống trộm <br />
              <span className="text-primary italic">An toàn tuyệt đối</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Bảo vệ tài sản của bạn với công nghệ tiên tiến nhất. Cảnh báo tức thì qua điện thoại, định vị GPS chính
              xác và khả năng chống bẻ khóa vượt trội.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <Link href="/products">
                <Button
                  size="lg"
                  className="h-14 px-10 font-black text-lg shadow-xl shadow-primary/25 rounded-2xl group"
                >
                  <ShoppingCart className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  MUA NGAY
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-10 font-bold text-lg rounded-2xl bg-background/50 backdrop-blur-sm border-2"
              >
                <Phone className="mr-2 h-5 w-5" />
                Tư Vấn Miễn Phí
              </Button>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 text-sm text-muted-foreground font-medium uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Bảo hành 12 tháng</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Lắp đặt tận nơi</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative z-10 w-full max-w-xl">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/10 rounded-full blur-[100px]"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-card bg-card shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] group">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj4KP7RmeREBOkGa3SqAJA-qkrr1sUdsgYIbcVDwVOXcIT8hH_JnOCUujvtUfF4NdVN_HajUoAs_u-MO9nL5ywt6hSCnLhYGHQvovRvjbIlwydcB6hDOMs5tzgYSco42god2GFQN4M4QOvqOZcHKRQmZMSWFaIdxDRe5eAxkqn-mxmrFUEUUn4gWRwttOhvOlYicMbcm9Fjy5GmPWR6uEFpn59QJgil-JVwSMB_eX6Ctp4C3Es91dkDSuQUIi6T2bLB4ZIRcwNC1g"
                  alt="Motorcycle Dashboard"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-xl p-4 rounded-2xl border border-white/10 flex items-center justify-between shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e] animate-pulse"></div>
                    <span className="text-sm font-bold text-white uppercase tracking-widest">
                      Trạng thái: Đã kích hoạt
                    </span>
                  </div>
                  <Lock className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-muted/20 border-y border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-black uppercase tracking-tight">Tại sao bạn cần chống trộm?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Đừng để mất tài sản mới lo làm chuồng. Bảo vệ xế yêu của bạn ngay hôm nay.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              icon={<ShieldAlert className="h-6 w-6" />}
              label="Vụ trộm mỗi ngày"
              value="100+"
              trend="+15%"
              variant="danger"
            />
            <StatCard
              icon={<MapPin className="h-6 w-6" />}
              label="Tỉ lệ tìm lại xe"
              value="< 5%"
              subtext="nếu không có GPS"
              variant="info"
            />
            <StatCard
              icon={<Zap className="h-6 w-6" />}
              label="Thời gian bẻ khóa"
              value="3s"
              subtext="rất nhanh chóng"
              variant="warning"
            />
            <StatCard
              icon={<ShieldCheck className="h-6 w-6" />}
              label="Bảo vệ an toàn"
              value="24/7"
              trend="100%"
              variant="success"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-background relative overflow-hidden" id="features">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <span className="text-primary font-black tracking-[0.2em] uppercase text-xs">CÔNG NGHỆ VƯỢT TRỘI</span>
            <h2 className="text-4xl lg:text-5xl font-black mt-2 tracking-tight">Tính năng bảo mật đa lớp</h2>
            <p className="text-muted-foreground text-lg">
              Tích hợp những công nghệ an ninh hiện đại nhất trên thị trường hiện nay.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Smartphone className="h-7 w-7" />}
              title="Cảnh báo qua App"
              description="Nhận thông báo hoặc cuộc gọi tức thì khi xe bị rung lắc, mở khóa trái phép hoặc di dời khỏi vị trí an toàn."
              index={1}
            />
            <FeatureCard
              icon={<MapPin className="h-7 w-7" />}
              title="Định vị GPS 4G"
              description="Theo dõi vị trí chính xác đến từng số nhà. Xem lại lịch sử di chuyển chi tiết trong vòng 90 ngày."
              index={2}
            />
            <FeatureCard
              icon={<Lock className="h-7 w-7" />}
              title="Chống bẻ khóa vạn năng"
              description="Hệ thống tự động ngắt điện toàn xe khi phát hiện ổ khóa bị can thiệp bởi vam, đoản hoặc chìa giả."
              index={3}
            />
            <FeatureCard
              icon={<BatteryCharging className="h-7 w-7" />}
              title="Siêu tiết kiệm bình"
              description="Công nghệ Smart-Sleep tự động ngủ đông khi xe tắt máy lâu ngày, bảo vệ tuyệt đối ắc quy xe."
              index={4}
            />
            <FeatureCard
              icon={<Droplets className="h-7 w-7" />}
              title="Chống nước chuẩn IP67"
              description="Thiết kế nguyên khối chống nước tuyệt đối, bền bỉ trong mọi điều kiện thời tiết khắc nghiệt."
              index={5}
            />
            <FeatureCard
              icon={<Zap className="h-7 w-7" />}
              title="Tắt máy từ xa 4.0"
              description="Trong trường hợp khẩn cấp, bạn có thể khóa máy xe ngay lập tức thông qua Smartphone chỉ với 1 chạm."
              index={6}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-muted/20 relative" id="guide">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black uppercase tracking-tight">Quy trình 3 bước đơn giản</h2>
            <p className="text-muted-foreground text-lg">Chỉ với 30 phút để bảo vệ tài sản của bạn mãi mãi.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-border -z-10"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <StepItem
                number="01"
                icon={<Settings className="h-8 w-8" />}
                title="Lắp đặt chuyên nghiệp"
                description="Kỹ thuật viên lắp đặt tận nơi chỉ trong 30 phút. Cam kết không cắt dây zin, an toàn tuyệt đối cho hệ thống điện."
              />
              <StepItem
                number="02"
                icon={<Smartphone className="h-8 w-8" />}
                title="Kích hoạt ứng dụng"
                description="Tải App MotoSafe, quét mã QR trên thiết bị để kích hoạt và đồng bộ dữ liệu ngay lập tức với điện thoại."
              />
              <StepItem
                number="03"
                icon={<Shield className="h-8 w-8" />}
                title="An tâm sử dụng"
                description="Xe của bạn đã được bảo vệ 24/7. Bạn có thể theo dõi và điều khiển mọi tính năng an ninh từ bất cứ đâu."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-32 bg-background" id="products">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-black uppercase tracking-tight">Sản phẩm bán chạy</h2>
              <p className="text-muted-foreground">
                Những thiết bị bảo mật được hàng nghìn Biker tin dùng nhất hiện nay.
              </p>
            </div>
            <Link href="/products">
              <Button
                variant="outline"
                className="h-12 px-6 font-bold border-2 rounded-xl group hover:bg-primary hover:text-white transition-all bg-transparent"
              >
                Xem tất cả
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard
              id="1"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNhK4GPlEC201y6gDEw3nzKJGemA8cRLQBBAlEJ_Nn_F6wLbVmdz2NY6072x2Gh57g7R48hcZONmCBTa1C7y7ex7enPMtgV4J0fFGNNLUdJw4IILr7GSyJaKWGYWp9mGMl-Inhl4RFim3Ut_35unbVQpTTMTNaZejgqAjlxShPxGaUb5pcIyenMAe1fY0NLDYmJnpvui93kK3DqQTgauLHPlqbAUBErwMNQhRuNFdix67UqyXrqCqyxN1A4NBJIBlmw2yHs1WFX0"
              title="MotoSafe GPS Pro 4G S1"
              price="1.450.000₫"
              oldPrice="1.890.000₫"
              badge="Best Seller"
              rating={5}
              reviews={156}
            />
            <ProductCard
              id="2"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCU_NsL6UpnaWyj8npg2L7VxQipOskcwoPLgWvslYJ-Xil7Q_d6gI23StU_nEyXkLVii8a10Sfj7ly_2y09NuZWOXLqx5cvJdhaAdqeTsX7ahABs4Z1gBVgzOt73bfEjp5gMjggr7Gm397-hMVVTUMqdsk78fTr1O_MzS15zh63XTdHjAvERnkrrggejXzbjfBnJVafMgU-nsO6NoI7gh1j4Nm7x0QhB5H6Wxx72bqKMqjbZ-5VHMMoGNTsuHh20LYqf6K2fcz-T8I"
              title="SmartKey V3 Anti-Theft"
              price="2.990.000₫"
              oldPrice="3.500.000₫"
              badge="Premium"
              rating={4.8}
              reviews={89}
            />
            <ProductCard
              id="3"
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCY1U3E6pKVasT7oLjvhdQpjSSwnJ1NgFUOyCt5k8IQrZXRY3X_nLHsZPbrypZ2xkAUZiaVm7gfiFIUFA0eEBj3QV3fNrGwQGvpOUqMHM3NnDtF-m0lLMpkaGSe4NIvA1jrmIASBix2nWAlWsLCO5pQVrMxoBx7OpglgFynHa8J0dZIfSxjpI-VmgqCvH9o7eC52T81f_2AMxjWClhnyVu4JleVGIgNtJWovcgmulF3RJdqrpesImqGnNz0lnufc8x2v9aKDCVKAx0"
              title="Alarm Sensor X-Gen 2"
              price="850.000₫"
              oldPrice="1.200.000₫"
              badge="Flash Sale"
              rating={4.5}
              reviews={212}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-muted/20 border-t border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black uppercase text-center mb-20 tracking-tight">Phản hồi từ khách hàng</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Minh Tuấn"
              role="Honda SH 150i"
              text="Tuần trước xe mình suýt bị bẻ khóa ở quán cafe, may nhờ có còi báo động hú lên nên trộm bỏ chạy. Thiết bị của các bạn thực sự cứu mình một bàn thua trông thấy."
              stars={5}
            />
            <TestimonialCard
              name="Thanh Hương"
              role="Yamaha Grande"
              text="Định vị GPS rất nhạy, mình cho bạn mượn xe đi tỉnh vẫn theo dõi được lộ trình chi tiết. Ứng dụng mượt mà, dễ sử dụng cho cả người không rành công nghệ."
              stars={5}
            />
            <TestimonialCard
              name="Hoàng Nam"
              role="Exciter 155"
              text="Nhân viên tư vấn nhiệt tình, lắp đặt nhanh gọn. Sản phẩm hoàn thiện tốt, không gây hao bình như các loại rẻ tiền trước đây mình từng sử dụng."
              stars={4}
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight italic">
            BẢO VỆ TÀI SẢN CỦA BẠN NGAY HÔM NAY!
          </h2>
          <p className="text-white/80 text-xl max-w-3xl mx-auto font-medium">
            Đừng đợi đến khi mất xe mới lo chống trộm. Trang bị giải pháp an ninh AntiTheft Moto ngay để tận hưởng sự an
            tâm tuyệt đối.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <Button
              size="lg"
              className="h-16 px-12 bg-white text-primary font-black text-xl rounded-2xl shadow-2xl hover:bg-zinc-100 transition-all hover:scale-105 uppercase tracking-wider"
            >
              Đặt hàng ngay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-16 px-12 text-white border-white/50 border-2 font-black text-xl rounded-2xl hover:bg-white/10 transition-all uppercase tracking-wider bg-transparent"
            >
              Liên hệ tư vấn
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 opacity-80">
            <TrustItem icon={<CheckCircle className="h-8 w-8" />} label="Chính hãng 100%" />
            <TrustItem icon={<Truck className="h-8 w-8" />} label="Ship COD toàn quốc" />
            <TrustItem icon={<ShieldCheck className="h-8 w-8" />} label="Bảo hành 12 tháng" />
            <TrustItem icon={<MessageCircle className="h-8 w-8" />} label="Hỗ trợ 24/7" />
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  trend,
  subtext,
  variant,
}: {
  icon: React.ReactNode
  label: string
  value: string
  trend?: string
  subtext?: string
  variant: "danger" | "info" | "warning" | "success"
}) {
  const colors = {
    danger: "text-red-500 bg-red-500/10 border-red-500/20",
    info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    warning: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    success: "text-green-500 bg-green-500/10 border-green-500/20",
  }

  return (
    <div className="p-8 rounded-3xl bg-card border border-border hover:border-primary/40 transition-all group hover:shadow-2xl">
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${colors[variant]}`}
      >
        {icon}
      </div>
      <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">{label}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-4xl font-black tracking-tight">{value}</h3>
        {trend && (
          <span className={`text-sm font-black ${variant === "danger" ? "text-red-500" : "text-green-500"}`}>
            {trend}
          </span>
        )}
        {subtext && <span className="text-xs text-muted-foreground font-medium">{subtext}</span>}
      </div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
  index,
}: { icon: React.ReactNode; title: string; description: string; index: number }) {
  return (
    <div className="group flex flex-col gap-6 p-8 rounded-[2rem] bg-card border border-border hover:border-primary/50 transition-all hover:shadow-2xl relative overflow-hidden">
      <div className="absolute -top-4 -right-4 text-8xl font-black text-muted-foreground/5 pointer-events-none">
        {index}
      </div>
      <div className="w-16 h-16 rounded-[1.25rem] bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/30 group-hover:rotate-6 transition-transform">
        {icon}
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black tracking-tight group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed font-medium">{description}</p>
      </div>
    </div>
  )
}

function StepItem({
  number,
  icon,
  title,
  description,
}: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="w-24 h-24 rounded-full bg-card border-4 border-background flex items-center justify-center text-primary mb-8 shadow-xl relative z-10 group-hover:scale-110 group-hover:border-primary transition-all duration-500">
        {icon}
        <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-black text-sm border-4 border-background shadow-lg">
          {number}
        </div>
      </div>
      <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground font-medium leading-relaxed max-w-xs">{description}</p>
    </div>
  )
}

function ProductCard({
  id = "1", // Default ID for demo
  image,
  title,
  price,
  oldPrice,
  badge,
  rating,
  reviews,
}: {
  id?: string
  image: string
  title: string
  price: string
  oldPrice: string
  badge: string
  rating: number
  reviews: number
}) {
  return (
    <div className="group flex flex-col bg-card rounded-[2rem] border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative">
      <div className="absolute top-4 left-4 z-10">
        <Badge className="bg-primary hover:bg-primary font-black uppercase text-[10px] tracking-widest px-3 py-1 rounded-full shadow-lg">
          {badge}
        </Badge>
      </div>
      <Link
        href="/customer/products/productdetail"
        className="aspect-[4/3] relative overflow-hidden bg-muted p-8 flex items-center justify-center"
      >
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={400}
          height={300}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
        />
      </Link>
      <div className="p-8 flex flex-col flex-1 gap-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-muted-foreground"}`}
            />
          ))}
          <span className="text-xs text-muted-foreground font-bold ml-2">({reviews} ĐÁNH GIÁ)</span>
        </div>
        <Link href="/customer/products/productdetail">
          <h3 className="text-xl font-black leading-tight tracking-tight group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-muted-foreground line-through font-bold">{oldPrice}</span>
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

function TestimonialCard({ name, role, text, stars }: { name: string; role: string; text: string; stars: number }) {
  return (
    <div className="p-10 rounded-[2.5rem] bg-card border border-border relative hover:shadow-2xl transition-all group">
      <Quote className="absolute top-8 right-8 h-12 w-12 text-primary/5 group-hover:text-primary/10 transition-colors" />
      <div className="flex gap-1 mb-6 text-yellow-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < stars ? "fill-current" : "opacity-20"}`} />
        ))}
      </div>
      <p className="text-muted-foreground font-medium leading-relaxed mb-8 italic text-lg">"{text}"</p>
      <div className="flex items-center gap-4 pt-4 border-t border-border">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black uppercase tracking-widest text-lg">
          {name[0]}
        </div>
        <div>
          <h4 className="font-black tracking-tight">{name}</h4>
          <p className="text-xs font-bold text-primary uppercase tracking-widest">{role}</p>
        </div>
      </div>
    </div>
  )
}

function TrustItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-white bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">{icon}</div>
      <span className="text-xs font-black uppercase tracking-[0.2em] text-white/90">{label}</span>
    </div>
  )
}
