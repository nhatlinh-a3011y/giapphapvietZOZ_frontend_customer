import type React from "react"
import {
  Phone,
  MessageSquare,
  Headphones,
  Wrench,
  Mail,
  Store,
  MapPin,
  Send,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center px-4 overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk6KgE_8bI3JaEfogy_gSqOCOex7omMzxKLKRfz0_aIjqY5gTjP4ZweDRZvpvcAQ_OGOd-jvl494bjrCaUXoH3rzqARlrsgWYkOLVqIhOEao1aBJh6d85R0wsK2KSQGIcYHYKVHXSa5UoRHrbyBtAlfY_smVbNC-iZnbSWIf2GXKrcqtSqslngly8nlq22AaJ_gCi3j3HymXcHu8UFMZWd5D_Pfiyf5clFbc7rGfCphC7kQWYE5SqLyDHpcqslbn6wp0CmbUmeY2D4"
            alt="Motorcycle Contact Hero"
            fill
            className="object-cover opacity-20 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/60 to-background"></div>
        </div>

        <div className="relative z-10 container mx-auto text-center flex flex-col items-center gap-8">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/20 border-2 border-primary/30 text-primary text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
            Trung tâm hỗ trợ 24/7
          </div>
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] tracking-tight uppercase italic">
            Hỗ Trợ & Tư Vấn <br /> <span className="text-primary">Giải Pháp An Ninh</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed font-medium italic">
            Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng giải đáp mọi thắc mắc của bạn về hệ thống bảo mật thông minh
            MotoSafe.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 pt-6">
            <Button size="lg" className="h-16 px-10 font-black text-lg gap-3 rounded-2xl shadow-2xl shadow-primary/25">
              <Phone className="h-6 w-6" />
              GỌI HOTLINE NGAY
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-16 px-10 font-black text-lg gap-3 bg-background/50 backdrop-blur-sm border-2 rounded-2xl"
            >
              <MessageSquare className="h-6 w-6 text-primary" />
              CHAT QUA ZALO
            </Button>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="container mx-auto px-4 lg:px-10 py-16 -mt-24 relative z-20 max-w-[1440px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ContactInfoCard
            icon={<Headphones className="h-7 w-7" />}
            title="Kinh Doanh"
            subtitle="Tư vấn giải pháp bảo mật"
            value="1900 888 999"
          />
          <ContactInfoCard
            icon={<Wrench className="h-7 w-7" />}
            title="Kỹ Thuật"
            subtitle="Hướng dẫn lắp đặt & Bảo hành"
            value="0909 123 456"
          />
          <ContactInfoCard
            icon={<Mail className="h-7 w-7" />}
            title="Email"
            subtitle="Hợp tác đại lý & Dự án"
            value="HOTRO@ANTITHEFT.VN"
          />
          <ContactInfoCard
            icon={<Store className="h-7 w-7" />}
            title="Showroom"
            subtitle="Mở cửa: 08:00 - 20:00"
            value="QUẬN 10, TP.HCM"
          />
        </div>
      </section>

      {/* Form and Map */}
      <section className="container mx-auto px-4 lg:px-10 py-32 max-w-[1440px]">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Contact Form */}
          <div className="flex-1 space-y-12">
            <div className="space-y-4 border-l-8 border-primary pl-8">
              <h2 className="text-4xl font-black tracking-tight uppercase">Gửi yêu cầu hỗ trợ</h2>
              <p className="text-muted-foreground text-lg font-medium">
                Vui lòng điền thông tin, kỹ thuật viên sẽ phản hồi bạn trong vòng{" "}
                <span className="text-primary font-black">15 phút</span>.
              </p>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-card border-2 border-border p-12 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <ShieldAlert className="h-32 w-32" />
              </div>
              <div className="space-y-3 font-bold">
                <Label
                  htmlFor="name"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Họ và tên của bạn
                </Label>
                <Input
                  id="name"
                  placeholder="NGUYỄN VĂN A"
                  className="h-14 bg-muted/30 border-2 rounded-xl font-bold"
                />
              </div>
              <div className="space-y-3 font-bold">
                <Label
                  htmlFor="phone-form"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Số điện thoại <span className="text-primary">*</span>
                </Label>
                <Input
                  id="phone-form"
                  placeholder="0909 XXX XXX"
                  className="h-14 bg-muted/30 border-2 rounded-xl font-bold"
                />
              </div>
              <div className="col-span-full space-y-3 font-bold">
                <Label
                  htmlFor="subject"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Vấn đề cần giải quyết
                </Label>
                <select
                  id="subject"
                  className="w-full rounded-xl border-2 border-border bg-muted/30 px-4 h-14 text-sm font-bold uppercase focus:border-primary outline-none transition-colors"
                >
                  <option>Tư vấn lắp đặt thiết bị mới</option>
                  <option>Hỗ trợ kỹ thuật / Bảo hành</option>
                  <option>Đăng ký đại lý phân phối</option>
                  <option>Khiếu nại dịch vụ</option>
                </select>
              </div>
              <div className="col-span-full space-y-3 font-bold">
                <Label
                  htmlFor="message"
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Nội dung chi tiết yêu cầu
                </Label>
                <Textarea
                  id="message"
                  placeholder="MÔ TẢ YÊU CẦU CỦA BẠN TẠI ĐÂY..."
                  className="bg-muted/30 border-2 rounded-xl min-h-[150px] font-bold p-4 uppercase"
                />
              </div>
              <Button className="col-span-full h-16 text-lg font-black uppercase tracking-widest gap-3 rounded-2xl shadow-xl shadow-primary/20 group">
                GỬI TIN NHẮN NGAY
                <Send className="h-6 w-6 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
              </Button>
              <p className="col-span-full text-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                Thông tin của bạn được bảo mật tuyệt đối theo tiêu chuẩn quốc tế.
              </p>
            </form>
          </div>

          {/* Sidebar Info */}
          <div className="lg:w-[450px] space-y-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                Vị trí showroom
              </h3>
              <div className="relative w-full h-[350px] rounded-[2rem] overflow-hidden border-2 border-border shadow-xl group">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDORpioEMINo8VVBCCeiyhdgks7YG3UJi6B_5tlgql29zpiEX3dVkvx94iB9vObN8nrNFnCZvlTdMJFk1PmX9O0f2ucXOdciVamLJSC6P7R2YL9V5OT-IOenCG_DIEQN0rMGySydpttUqKqyvgVeoV__MDgGcZqJj26_M7mGGKuprdIYhU4O5MR-NRU1N_EdMsAayhus8euxM2-xTxs-iLjleT6xXHmAOXxsf0iyFsXTBMvBnleGCRP_60HfheRv-03WiJGwW8OIfDH"
                  alt="Showroom Map"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                  <Button variant="secondary" className="font-black uppercase tracking-widest rounded-xl h-12">
                    XEM TRÊN GOOGLE MAPS
                  </Button>
                </div>
                <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border-2 border-border">
                  <p className="text-xs font-black uppercase tracking-widest text-primary mb-1">
                    MOTO SAFE HEADQUARTER
                  </p>
                  <p className="text-sm font-bold leading-relaxed">
                    123 ĐƯỜNG 3/2, PHƯỜNG 12, QUẬN 10, TP. HỒ CHÍ MINH
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-4">
                <HelpCircle className="h-6 w-6 text-primary" />
                Câu hỏi thường gặp
              </h3>
              <Accordion type="single" collapsible className="w-full space-y-4">
                <FaqItem
                  value="faq-1"
                  question="QUY TRÌNH LẮP ĐẶT MẤT BAO LÂU?"
                  answer="Thời gian lắp đặt tiêu chuẩn là 30-45 phút. Kỹ thuật viên của chúng tôi cam kết lắp đặt an toàn, không cắt dây zin, giữ nguyên bảo hành của xe."
                />
                <FaqItem
                  value="faq-2"
                  question="Hệ thống có gây hao bình ắc quy?"
                  answer="Hoàn toàn không. Thiết bị được trang bị chip Smart-Sleep thế hệ mới, tự động giảm tiêu thụ điện năng xuống mức tối thiểu khi xe không hoạt động."
                />
                <FaqItem
                  value="faq-3"
                  question="Chính sách bảo hành như thế nào?"
                  answer="Mọi sản phẩm MotoSafe đều được bảo hành chính hãng 12 tháng. Chúng tôi áp dụng chính sách 1 đổi 1 trong 30 ngày đầu nếu phát sinh lỗi kỹ thuật."
                />
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight italic">
            BẢO VỆ XẾ YÊU CỦA BẠN NGAY HÔM NAY!
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto font-bold uppercase tracking-widest leading-relaxed">
            Đừng để rủi ro đến mới tìm cách phòng tránh. Liên hệ với MotoSafe để được tư vấn giải pháp an ninh tối ưu.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <Button
              size="lg"
              className="h-16 px-12 bg-white text-primary font-black text-xl rounded-2xl shadow-2xl hover:bg-zinc-100 transition-all uppercase tracking-widest"
            >
              XEM SẢN PHẨM
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
            <div className="flex items-center gap-4 text-white font-black text-lg bg-black/20 px-8 rounded-2xl border border-white/20">
              <Clock className="h-6 w-6" />
              HOTLINE: 1900 888 999
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactInfoCard({
  icon,
  title,
  subtitle,
  value,
}: { icon: React.ReactNode; title: string; subtitle: string; value: string }) {
  return (
    <div className="flex flex-col gap-6 rounded-[2.5rem] border-2 border-border bg-card p-10 shadow-xl hover:shadow-2xl transition-all group cursor-pointer hover:border-primary/50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 group-hover:h-full transition-all duration-700 pointer-events-none opacity-5"></div>
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg">
        {icon}
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-black uppercase tracking-tight">{title}</h3>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{subtitle}</p>
        <p className="text-primary font-black text-2xl mt-4 tracking-tighter group-hover:scale-105 transition-transform origin-left">
          {value}
        </p>
      </div>
    </div>
  )
}

function FaqItem({ value, question, answer }: { value: string; question: string; answer: string }) {
  return (
    <AccordionItem
      value={value}
      className="border-2 border-border rounded-[1.5rem] bg-card px-4 overflow-hidden shadow-sm"
    >
      <AccordionTrigger className="hover:no-underline font-black text-xs uppercase tracking-[0.15em] py-6 px-4">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground text-sm font-medium leading-relaxed px-4 pb-8 border-t border-border pt-6">
        {answer}
      </AccordionContent>
    </AccordionItem>
  )
}
