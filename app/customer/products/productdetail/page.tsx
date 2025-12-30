import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Bolt,
  MapPin,
  Vibrate,
  Smartphone,
  BatteryCharging,
  Droplets,
  ChevronRight,
  Plus,
  Minus,
  CheckCircle2,
  Play,
  Share2,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from "next/image"
import Link from "next/link"

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Breadcrumbs */}
      <nav className="w-full max-w-[1440px] mx-auto px-4 lg:px-10 py-6">
        <div className="flex items-center text-xs font-bold uppercase tracking-widest text-muted-foreground gap-3">
          <Link href="/" className="hover:text-primary transition-colors">
            Trang chủ
          </Link>
          <ChevronRight className="h-3 w-3 text-muted-foreground/30" />
          <Link href="/products" className="hover:text-primary transition-colors">
            Sản phẩm
          </Link>
          <ChevronRight className="h-3 w-3 text-muted-foreground/30" />
          <span className="text-foreground">MotoSafe GPS Pro 4G</span>
        </div>
      </nav>

      {/* Main Product Info Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 lg:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[4/3] bg-muted rounded-[2.5rem] border border-border overflow-hidden group">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBNhK4GPlEC201y6gDEw3nzKJGemA8cRLQBBAlEJ_Nn_F6wLbVmdz2NY6072x2Gh57g7R48hcZONmCBTa1C7y7ex7enPMtgV4J0fFGNNLUdJw4IILr7GSyJaKWGYWp9mGMl-Inhl4RFim3Ut_35unbVQpTTMTNaZejgqAjlxShPxGaUb5pcIyenMAe1fY0NLDYmJnpvui93kK3DqQTgauLHPlqbAUBErwMNQhRuNFdix67UqyXrqCqyxN1A4NBJIBlmw2yHs1WFX0"
                alt="MotoSafe GPS Pro 4G Main View"
                width={800}
                height={600}
                className="w-full h-full object-contain p-12 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-8 left-8">
                <Badge className="bg-red-500 hover:bg-red-600 font-black uppercase text-xs tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-red-500/20">
                  GIẢM 23%
                </Badge>
              </div>
              <div className="absolute bottom-8 right-8 flex gap-3">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-12 w-12 rounded-2xl bg-background/80 backdrop-blur shadow-xl"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-12 w-12 rounded-2xl bg-background/80 backdrop-blur shadow-xl text-red-500"
                >
                  <Heart className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  className={`aspect-square rounded-2xl border-2 overflow-hidden bg-muted transition-all ${i === 1 ? "border-primary" : "border-transparent hover:border-primary/50"}`}
                >
                  <Image
                    src={`https://lh3.googleusercontent.com/aida-public/AB6AXuCBNhK4GPlEC201y6gDEw3nzKJGemA8cRLQBBAlEJ_Nn_F6wLbVmdz2NY6072x2Gh57g7R48hcZONmCBTa1C7y7ex7enPMtgV4J0fFGNNLUdJw4IILr7GSyJaKWGYWp9mGMl-Inhl4RFim3Ut_35unbVQpTTMTNaZejgqAjlxShPxGaUb5pcIyenMAe1fY0NLDYmJnpvui93kK3DqQTgauLHPlqbAUBErwMNQhRuNFdix67UqyXrqCqyxN1A4NBJIBlmw2yHs1WFX0`}
                    alt={`Thumbnail ${i}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-contain p-2"
                  />
                </button>
              ))}
              <button className="aspect-square rounded-2xl border-2 border-transparent bg-muted overflow-hidden relative group">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj4KP7RmeREBOkGa3SqAJA-qkrr1sUdsgYIbcVDwVOXcIT8hH_JnOCUujvtUfF4NdVN_HajUoAs_u-MO9nL5ywt6hSCnLhYGHQvovRvjbIlwydcB6hDOMs5tzgYSco42god2GFQN4M4QOvqOZcHKRQmZMSWFaIdxDRe5eAxkqn-mxmrFUEUUn4gWRwttOhvOlYicMbcm9Fjy5GmPWR6uEFpn59QJgil-JVwSMB_eX6Ctp4C3Es91dkDSuQUIi6T2bLB4ZIRcwNC1g"
                  alt="Video Thumbnail"
                  width={150}
                  height={150}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                    <Play className="h-5 w-5 text-white fill-current" />
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Product Details Form */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="space-y-4 pb-8 border-b border-border">
              <div className="flex items-center gap-3">
                <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/10 border-green-500/20 px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-widest">
                  CÒN HÀNG
                </Badge>
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  MÃ SP: MS-GPS-4G
                </span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black leading-tight tracking-tight">
                MotoSafe GPS Pro 4G - Định vị chống trộm thông minh
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="text-foreground font-black text-sm ml-1">4.8</span>
                </div>
                <div className="w-px h-4 bg-border"></div>
                <span className="text-muted-foreground font-bold text-sm">128 ĐÁNH GIÁ</span>
                <div className="w-px h-4 bg-border"></div>
                <span className="text-muted-foreground font-bold text-sm">3.4K ĐÃ BÁN</span>
              </div>
            </div>

            <div className="py-8 space-y-8">
              <div className="flex items-end gap-4">
                <span className="text-4xl font-black text-primary tracking-tighter">1.450.000₫</span>
                <span className="text-xl text-muted-foreground line-through font-bold pb-1">1.890.000₫</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
                  Tính năng nổi bật
                </h3>
                <div className="grid grid-cols-2 gap-y-4">
                  {[
                    { icon: <Bolt />, text: "Cảnh báo tức thì 0.1s" },
                    { icon: <MapPin />, text: "Định vị chính xác 5m" },
                    { icon: <Vibrate />, text: "Cảm biến rung/nghiêng" },
                    { icon: <Smartphone />, text: "Điều khiển qua App" },
                    { icon: <BatteryCharging />, text: "Siêu tiết kiệm bình" },
                    { icon: <Droplets />, text: "Chống nước IP67" },
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-muted-foreground">
                      <div className="text-primary">{feature.icon}</div>
                      {feature.text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Chọn phiên bản</h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 rounded-2xl border-2 border-primary bg-primary/5 cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center p-1">
                        <div className="w-full h-full rounded-full bg-primary"></div>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-sm uppercase tracking-tight">Bản Tiêu Chuẩn (GPS + Còi)</span>
                        <span className="text-xs font-bold text-muted-foreground">Cơ bản, tiết kiệm</span>
                      </div>
                    </div>
                    <span className="font-black text-primary">1.450.000₫</span>
                  </label>
                  <label className="flex items-center justify-between p-4 rounded-2xl border-2 border-border hover:border-primary/50 cursor-pointer group transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full border-2 border-border group-hover:border-primary/50 flex items-center justify-center p-1"></div>
                      <div className="flex flex-col">
                        <span className="font-black text-sm uppercase tracking-tight">
                          Bản Cao Cấp (GPS + Tắt máy xa)
                        </span>
                        <span className="text-xs font-bold text-muted-foreground">An toàn tối đa</span>
                      </div>
                    </div>
                    <span className="font-black text-muted-foreground group-hover:text-primary transition-colors">
                      1.850.000₫
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <div className="w-32 flex flex-col gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    Số lượng
                  </span>
                  <div className="flex items-center h-14 bg-muted rounded-2xl border-2 border-border">
                    <button className="flex-1 h-full flex items-center justify-center hover:text-primary transition-colors">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="flex-1 h-full flex items-center justify-center font-black">1</span>
                    <button className="flex-1 h-full flex items-center justify-center hover:text-primary transition-colors">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <Link href="/checkout" className="flex-1">
                  <Button size="lg" className="h-16 w-full rounded-2xl font-black text-lg shadow-xl shadow-primary/25">
                    MUA NGAY
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-16 w-16 rounded-2xl border-2 shrink-0 bg-transparent"
                >
                  <ShoppingCart className="h-6 w-6" />
                </Button>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-muted/50 border border-border space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-border">
                <ShieldCheck className="h-6 w-6 text-green-500" />
                <span className="font-black text-sm uppercase tracking-tight">An tâm mua sắm tại MotoSafe</span>
              </div>
              <ul className="space-y-4">
                {[
                  "Bảo hành chính hãng 12 tháng (1 đổi 1)",
                  "Hoàn tiền nếu phát hiện hàng giả, hàng nhái",
                  "Hỗ trợ kỹ thuật trọn đời, lắp đặt tận nơi",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-bold text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-[10px]">
                      {i + 1}
                    </div>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="w-full bg-muted/20 border-y border-border py-20">
        <div className="container mx-auto px-4 lg:px-10">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-auto p-0 mb-12 gap-8 overflow-x-auto hide-scroll">
              {["description", "specs", "guide", "warranty"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="data-[state=active]:bg-transparent data-[state=active]:border-primary border-b-4 border-transparent rounded-none h-auto py-4 px-2 font-black text-sm uppercase tracking-widest text-muted-foreground data-[state=active]:text-primary transition-all"
                >
                  {tab === "description"
                    ? "Mô tả chi tiết"
                    : tab === "specs"
                      ? "Thông số kỹ thuật"
                      : tab === "guide"
                        ? "Hướng dẫn lắp đặt"
                        : "Chính sách bảo hành"}
                </TabsTrigger>
              ))}
            </TabsList>
            <TabsContent
              value="description"
              className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="max-w-4xl space-y-6">
                <h3 className="text-3xl font-black leading-tight tracking-tight">
                  Bảo vệ xe máy toàn diện với MotoSafe GPS Pro 4G
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                  MotoSafe GPS Pro 4G là thiết bị định vị và chống trộm xe máy tiên tiến nhất hiện nay, sử dụng công
                  nghệ mạng 4G cho tốc độ truyền tải dữ liệu cực nhanh và độ chính xác cao. Sản phẩm được thiết kế nhỏ
                  gọn, chống nước, dễ dàng lắp đặt giấu kín trên mọi loại xe máy.
                </p>
                <div className="grid md:grid-cols-2 gap-12 py-8">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-black tracking-tight uppercase">Định vị GPS siêu chính xác</h4>
                    <p className="text-muted-foreground font-medium">
                      Sử dụng chip GPS độ nhạy cao kết hợp LBS, giúp xác định vị trí xe chính xác đến từng số nhà, ngõ
                      hẻm. Bản đồ Google Maps cập nhật liên tục.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <Bolt className="h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-black tracking-tight uppercase">Cảnh báo chống trộm đa lớp</h4>
                    <p className="text-muted-foreground font-medium">
                      Hệ thống cảm biến rung động 3D phát hiện ngay lập tức khi xe bị rung lắc, dắt đi hoặc mở khóa trái
                      phép. Gửi cảnh báo về điện thoại và hú còi báo động.
                    </p>
                  </div>
                </div>
                <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-border shadow-2xl">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgcqNKB5lySne6ufdX4u3ulsvmLHkBa-3_Wv3iZCntnUqk-Rtk94ed4vP4fhpTfmQAgZGidSERq5uBnp7wbfJ4JJ0HIWcyObKPahXK3OrWM7pQPrseyrPctDzc2o3046mfahQ8IOhJmgiyyhxPPzvzjfEW0wLQrjs5DL5L2U9jFCw5nyjfpr2AgizbUvdxD093exYitXtqWL6WowHIH92P6zmhHklET6RbYVl7vjRodbC1DhGYdT_kXrYZXEq8HcohH6sJQMNANeor"
                    alt="Feature Showcase"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="specs">
              <div className="max-w-2xl bg-card border border-border rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-border">
                    {[
                      { label: "Kích thước", value: "78 x 43 x 15 mm" },
                      { label: "Trọng lượng", value: "48g" },
                      { label: "Điện áp hoạt động", value: "9V - 36V DC" },
                      { label: "Băng tần", value: "4G LTE / 2G GSM" },
                      { label: "Chip GPS", value: "AT6558R độ nhạy cao" },
                      { label: "Pin dự phòng", value: "150mAh (Hoạt động 4-6h)" },
                      { label: "Chống nước", value: "Tiêu chuẩn IP67" },
                    ].map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                        <td className="px-8 py-4 font-black text-xs uppercase tracking-widest text-muted-foreground w-1/3">
                          {row.label}
                        </td>
                        <td className="px-8 py-4 font-bold text-sm">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            <TabsContent value="guide" className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Chuẩn bị & Lắp SIM",
                  desc: "Mở nắp thiết bị, lắp SIM 4G đã đăng ký data vào khe sim. Bật công tắc nguồn bên cạnh khe sim (nếu có).",
                },
                {
                  step: "02",
                  title: "Đấu nối điện",
                  desc: "Xác định dây nguồn của xe (sau khóa hoặc trực tiếp ắc quy). Đấu dây đỏ vào cực dương (+), dây đen vào cực âm (-). Quấn băng keo cách điện kỹ càng.",
                },
                {
                  step: "03",
                  title: "Tải App & Đăng nhập",
                  desc: "Tải ứng dụng MotoSafe trên AppStore hoặc Google Play. Đăng nhập bằng tài khoản và mật khẩu được cung cấp trên vỏ hộp.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start max-w-2xl">
                  <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-lg shrink-0 shadow-lg shadow-primary/25">
                    {item.step}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-black uppercase tracking-tight">{item.title}</h4>
                    <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </TabsContent>
            <TabsContent value="warranty" className="max-w-2xl space-y-8">
              <div className="space-y-6">
                <p className="text-lg font-bold text-muted-foreground leading-relaxed">
                  Tại MotoSafe, chúng tôi cam kết mang đến những sản phẩm chất lượng nhất cùng chế độ hậu mãi uy tín:
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span className="font-bold text-muted-foreground">
                      Thời gian bảo hành: <span className="text-foreground">12 tháng</span> kể từ ngày mua hàng.
                    </span>
                  </li>
                  <li className="flex gap-3 items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span className="font-bold text-muted-foreground">
                      Hình thức bảo hành: <span className="text-foreground">Đổi mới 1-1 trong 30 ngày đầu</span> nếu có
                      lỗi nhà sản xuất.
                    </span>
                  </li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-10">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-12">Sản phẩm liên quan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <RelatedProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCU_NsL6UpnaWyj8npg2L7VxQipOskcwoPLgWvslYJ-Xil7Q_d6gI23StU_nEyXkLVii8a10Sfj7ly_2y09NuZWOXLqx5cvJdhaAdqeTsX7ahABs4Z1gBVgzOt73bfEjp5gMjggr7Gm397-hMVVTUMqdsk78fTr1O_MzS15zh63XTdHjAvERnkrrggejXzbjfBnJVafMgU-nsO6NoI7gh1j4Nm7x0QhB5H6Wxx72bqKMqjbZ-5VHMMoGNTsuHh20LYqf6K2fcz-T8I"
              title="SmartKey V2 Anti-Theft"
              price="1.990.000₫"
              rating={4.8}
            />
            <RelatedProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuCY1U3E6pKVasT7oLjvhdQpjSSwnJ1NgFUOyCt5k8IQrZXRY3X_nLHsZPbrypZ2xkAUZiaVm7gfiFIUFA0eEBj3QV3fNrGwQGvpOUqMHM3NnDtF-m0lLMpkaGSe4NIvA1jrmIASBix2nWAlWsLCO5pQVrMxoBx7OpglgFynHa8J0dZIfSxjpI-VmgqCvH9o7eC52T81f_2AMxjWClhnyVu4JleVGIgNtJWovcgmulF3RJdqrpesImqGnNz0lnufc8x2v9aKDCVKAx0"
              title="Alarm Sensor X1"
              price="690.000₫"
              rating={5}
            />
            <RelatedProductCard
              image="https://lh3.googleusercontent.com/aida-public/AB6AXuBj4KP7RmeREBOkGa3SqAJA-qkrr1sUdsgYIbcVDwVOXcIT8hH_JnOCUujvtUfF4NdVN_HajUoAs_u-MO9nL5ywt6hSCnLhYGHQvovRvjbIlwydcB6hDOMs5tzgYSco42god2GFQN4M4QOvqOZcHKRQmZMSWFaIdxDRe5eAxkqn-mxmrFUEUUn4gWRwttOhvOlYicMbcm9Fjy5GmPWR6uEFpn59QJgil-JVwSMB_eX6Ctp4C3Es91dkDSuQUIi6T2bLB4ZIRcwNC1g"
              title="Khóa đĩa báo động Z-Lock"
              price="350.000₫"
              rating={4.2}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function RelatedProductCard({
  image,
  title,
  price,
  rating,
}: { image: string; title: string; price: string; rating: number }) {
  return (
    <div className="group bg-card rounded-3xl border border-border overflow-hidden hover:border-primary/50 transition-all p-6 flex items-center gap-6">
      <div className="w-24 h-24 bg-muted rounded-2xl p-2 flex items-center justify-center overflow-hidden shrink-0">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={100}
          height={100}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <div className="flex text-yellow-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.floor(rating) ? "fill-current" : "text-muted-foreground/30"}`}
            />
          ))}
        </div>
        <h3 className="font-black text-sm uppercase tracking-tight line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <span className="font-black text-primary">{price}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg bg-muted group-hover:bg-primary group-hover:text-white transition-all"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
