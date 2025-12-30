import {
  Shield,
  Eye,
  Gem,
  ArrowRight,
  Satellite,
  Bell,
  GlobeLock as PhoneLock,
  Flag,
  Settings2,
  Users,
  Map,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden border-b border-border bg-slate-950">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgcqNKB5lySne6ufdX4u3ulsvmLHkBa-3_Wv3iZCntnUqk-Rtk94ed4vP4fhpTfmQAgZGidSERq5uBnp7wbfJ4JJ0HIWcyObKPahXK3OrWM7pQPrseyrPctDzc2o3046mfahQ8IOhJmgiyyhxPPzvzjfEW0wLQrjs5DL5L2U9jFCw5nyjfpr2AgizbUvdxD093exYitXtqWL6WowHIH92P6zmhHklET6RbYVl7vjRodbC1DhGYdT_kXrYZXEq8HcohH6sJQMNANeor"
            alt="Security Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/30 italic">
            Về Chúng Tôi
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tighter mb-6 uppercase italic">
            Hành Trình Kiến Tạo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-500 to-primary">
              Sự An Tâm Tuyệt Đối
            </span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            AntiTheft Moto không chỉ bán thiết bị chống trộm. Chúng tôi cung cấp sự bình yên cho mỗi giấc ngủ và sự an
            toàn trên mọi nẻo đường của người Việt.
          </p>
        </div>
      </section>

      {/* Intro Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tight">
                  Khởi đầu từ nỗi lo chung
                </h2>
                <div className="w-20 h-1.5 bg-primary rounded-full" />
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Năm 2018, khi tỷ lệ trộm cắp xe máy tại các thành phố lớn đạt mức báo động, chúng tôi nhận ra rằng những
                ổ khóa cơ học truyền thống đã không còn đủ sức bảo vệ tài sản quý giá của người dân.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                <span className="text-foreground font-black italic">AntiTheft Moto</span> ra đời với một mục tiêu duy
                nhất: <strong className="text-primary uppercase italic font-black">Đi trước tội phạm một bước.</strong>{" "}
                Bằng cách kết hợp công nghệ IoT, Định vị GPS chính xác cao và AI cảnh báo sớm, chúng tôi đã giúp hàng
                ngàn khách hàng bảo vệ tài sản của mình ngay cả khi họ không ở gần xe.
              </p>
              <Button size="lg" className="w-fit font-black uppercase italic tracking-widest px-8 h-14">
                Khám phá giải pháp
              </Button>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl group-hover:bg-primary/30 transition-all" />
              <div className="relative rounded-2xl overflow-hidden border border-border aspect-video shadow-2xl">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9jus1xijlcZDNlbHbJn9f54dioX2kyL3LYMn76uWgujVFVVnBHvkwUbKl9xU-ffS9jAEPutVIVzbgw1mlTQPbnBVUzEiSOed4aQ4xUdl-QoUa2vlzjr4_PcB9sWM4Xwp1x0g7ZAk0kd8XSAHyD84vaHij2nJZR0KxJrKy1YiUZUpxuGICXyTnfV_7mSOUTbA2I_zOvnNDoNr8UHPOtEGdONy2wJZ_m2DBSPncOEvGtVkLOEZWIuhAhMOR29tqLVW9PTHIA134uBlR"
                  alt="Team working"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-24 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black uppercase italic tracking-tight">Kim Chỉ Nam Hoạt Động</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
              Chúng tôi cam kết mang lại giải pháp bảo vệ tối ưu nhất, kết hợp công nghệ hiện đại và sự thấu hiểu người
              dùng.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-3xl bg-background border border-border hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <Shield className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black uppercase italic mb-4">Sứ Mệnh</h3>
              <p className="text-muted-foreground leading-relaxed">
                Xóa bỏ nỗi lo mất trộm xe máy tại Việt Nam bằng công nghệ tiên tiến, mang lại sự an tâm tuyệt đối.
              </p>
            </div>
            <div className="group p-8 rounded-3xl bg-background border border-border hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black uppercase italic mb-4">Tầm Nhìn</h3>
              <p className="text-muted-foreground leading-relaxed">
                Trở thành thương hiệu an ninh phương tiện số 1 Đông Nam Á, tiên phong trong kỷ nguyên xe thông minh.
              </p>
            </div>
            <div className="group p-8 rounded-3xl bg-background border border-border hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <Gem className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black uppercase italic mb-4">Giá Trị Cốt Lõi</h3>
              <p className="text-muted-foreground leading-relaxed">
                Tin cậy - Chính xác - Tận tâm. Chúng tôi đặt sự an toàn của khách hàng lên hàng đầu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Section */}
      <section className="py-24 bg-slate-950 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-b border-border/20 pb-8">
            <h2 className="text-4xl font-black uppercase italic tracking-tight text-white">Công Nghệ & Giải Pháp</h2>
            <div className="flex items-center gap-2 text-primary font-black uppercase italic tracking-widest cursor-pointer hover:gap-4 transition-all group">
              Khám phá sức mạnh <ArrowRight className="h-5 w-5 group-hover:translate-x-1" />
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-border shadow-2xl bg-slate-900">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd1J0VvN950WuosAPGArhnJUH3HOrUCbnqRnDJZazSksTf4bEJvN4sqMobHo_dGCHjfkW214AuMU1gq5g2DC3aqHjiEV9ozJlw5wpEsDCtIStlBBEvphl6oG7A8Sp0zTaRHG-MZ-YNnDr6m0184qIBiTZqyOS_Xl0T9QdvkYXag7u48nl0HwckYg6jMhZGKbD4MfZWy_rOlAYdKggnd0j-w-D6R8LHanMX4WgRtTCe_vfRuZRvBVpoETtDjyhgAFkfc_SmjbNnwaj5"
                alt="App Interface"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 p-8 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-3xl">
                <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-white font-bold uppercase text-xs italic">Đang hoạt động</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono">ID: SAFE-2024-VN</span>
                </div>
                <div className="text-center py-12">
                  <div className="text-6xl font-black text-primary italic mb-2 tracking-tighter">0km/h</div>
                  <p className="text-muted-foreground uppercase text-[10px] font-bold tracking-[0.2em]">
                    Trạng thái: Đã khóa
                  </p>
                </div>
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-4">
                  <Bell className="h-6 w-6 text-red-500 animate-bounce" />
                  <div>
                    <p className="text-red-500 text-[10px] font-black uppercase italic">Cảnh báo xâm nhập</p>
                    <p className="text-white text-xs font-medium">Phát hiện rung lắc mạnh từ đuôi xe</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-12">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Satellite className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase italic mb-2 text-white">Định vị GPS 4G siêu tốc</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Chip GPS thế hệ mới nhất cho phép xác định vị trí xe chính xác tới từng mét. Kết nối 4G đảm bảo tín
                    hiệu không bị gián đoạn ngay cả trong hầm.
                  </p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 shrink-0 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Bell className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase italic mb-2 text-white">Cảnh báo tức thì</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Hệ thống cảm biến 3D phát hiện mọi tác động lạ. Gửi cảnh báo về điện thoại và kích hoạt còi hú 110dB
                    chỉ trong 0.5 giây.
                  </p>
                </div>
              </div>
              <div className="flex gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <PhoneLock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase italic mb-2 text-white">Điều khiển qua App thông minh</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Tắt máy từ xa, xem lại lịch sử di chuyển, thiết lập vùng an toàn - tất cả nằm gọn trong lòng bàn tay
                    bạn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black uppercase italic tracking-tight">Lịch Sử Phát Triển</h2>
            <p className="text-muted-foreground font-medium">
              Những cột mốc đáng nhớ trên con đường chinh phục niềm tin khách hàng
            </p>
          </div>
          <div className="space-y-12">
            {[
              {
                year: "2018",
                title: "Thành lập tại TP.HCM",
                desc: "Bắt đầu với đội ngũ 5 kỹ sư đam mê công nghệ bảo mật.",
                icon: <Flag className="h-5 w-5" />,
              },
              {
                year: "2019",
                title: "Ra mắt SafeRide V1",
                desc: "Sản phẩm chống trộm đầu tiên tích hợp nhận diện chủ xe tự động.",
                icon: <Settings2 className="h-5 w-5" />,
              },
              {
                year: "2021",
                title: "Cán mốc 100.000 khách hàng",
                desc: "Khẳng định vị thế top 3 thị phần thiết bị định vị xe máy phía Nam.",
                icon: <Users className="h-5 w-5" />,
              },
              {
                year: "2023",
                title: "Mở rộng toàn quốc",
                desc: "Hệ thống đại lý chính hãng phủ sóng 63 tỉnh thành.",
                icon: <Map className="h-5 w-5" />,
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-8 group">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all z-10">
                    {item.icon}
                  </div>
                  {idx !== 3 && <div className="w-px h-full bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="text-primary font-black uppercase italic text-sm tracking-widest block mb-1">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold italic uppercase mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
