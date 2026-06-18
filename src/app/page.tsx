"use client";

import { motion } from "framer-motion";
import { ArrowRight, Box, Layers, MessageCircle, Phone, Scissors } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { lineChatUrl, lineQuoteUrl, CONTACT } from "@/lib/config";

const LINE_HREF = lineChatUrl();
const LINE_GREET = lineQuoteUrl("สวัสดีครับ สนใจสั่งสินค้าจาก K2 Sign Media");

const CATEGORIES = [
  {
    id: "signage",
    title: "งานป้าย",
    titleEN: "Signage",
    description: "ป้าย QR Code และสติ๊กเกอร์ไดคัท คำนวณราคาออนไลน์ได้ทันที",
    icon: Layers,
    gradient: "from-blue-400 to-cyan-400",
    bg: "bg-blue-50",
    border: "border-blue-100",
    iconBg: "bg-blue-100",
    iconText: "text-blue-600",
  },
  {
    id: "premium",
    title: "ของพรีเมียม",
    titleEN: "Premium Goods",
    description: "พวงกุญแจอะคริลิกพิมพ์ UV เต็มสี ของแจก/งานอีเวนต์",
    icon: Box,
    gradient: "from-purple-400 to-pink-400",
    bg: "bg-purple-50",
    border: "border-purple-100",
    iconBg: "bg-purple-100",
    iconText: "text-purple-600",
  },
  {
    id: "garment",
    title: "เสื้อผ้า / สกรีน",
    titleEN: "Garment",
    description: "เสื้อ DTG พิมพ์ดิจิทัล ไม่มีขั้นต่ำ สีคมเหมือนรูป",
    icon: Scissors,
    gradient: "from-rose-400 to-orange-400",
    bg: "bg-rose-50",
    border: "border-rose-100",
    iconBg: "bg-rose-100",
    iconText: "text-rose-600",
  },
];

const countByCategory = (cat: string) => products.filter((p) => p.category === cat).length;

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between max-w-7xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white tracking-tighter text-sm shadow-sm">
              K2
            </div>
            <div>
              <div className="font-bold text-base leading-none text-foreground">Sign Media</div>
              <div className="text-xs text-muted-foreground leading-none mt-0.5">เคทูไซน์ มีเดีย</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/products?category=signage" className="hover:text-foreground transition-colors">งานป้าย</Link>
            <Link href="/products?category=premium" className="hover:text-foreground transition-colors">ของพรีเมียม</Link>
            <Link href="/products?category=garment" className="hover:text-foreground transition-colors">เสื้อผ้า</Link>
          </nav>
          <a
            href={LINE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-green-500 hover:bg-green-400 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            ติดต่อ LINE
          </a>
        </div>
      </header>

      <main className="flex-1 flex flex-col pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 pb-16 px-4 sm:px-6 text-center">
          {/* Soft gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 border border-white shadow-sm text-xs text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              รับผลิตครบวงจร · จัดส่งทั่วประเทศ
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4 leading-tight text-foreground">
              รู้ราคาทันที<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                ไม่ต้องรอแอดไลน์
              </span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-2 max-w-xl mx-auto">
              ป้าย QR · พวงกุญแจอะคริลิก · เสื้อ DTG · สติ๊กเกอร์
            </p>
            <p className="text-sm text-muted-foreground/70 mb-10">
              เลือกสินค้า ปรับตัวเลือก เห็นราคาประมาณการทันที แล้วส่งใบเสนอราคาเข้า LINE ได้เลย
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/products"
                className="h-12 px-8 rounded-full bg-primary hover:bg-primary/90 text-white font-bold flex items-center justify-center gap-2 transition-all group text-base shadow-lg shadow-primary/20"
              >
                คำนวณราคาทันที
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={LINE_GREET}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-8 rounded-full bg-white hover:bg-green-50 border border-green-200 text-green-700 font-bold flex items-center justify-center gap-2 transition-all text-base shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                สอบถามทาง LINE
              </a>
            </div>
          </motion.div>
        </section>

        {/* Category Cards */}
        <section className="px-4 sm:px-6 py-16 max-w-7xl mx-auto w-full bg-slate-50">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold mb-2 text-foreground">สินค้าและบริการ</h2>
            <p className="text-muted-foreground text-sm">เลือกหมวดหมู่เพื่อดูสินค้าและคำนวณราคาได้เลย</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
              >
                <Link
                  href={`/products?category=${cat.id}`}
                  className={`group flex flex-col p-6 rounded-2xl border ${cat.border} ${cat.bg} hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer bg-white`}
                >
                  <div className={`w-12 h-12 rounded-2xl mb-5 flex items-center justify-center ${cat.iconBg}`}>
                    <cat.icon className={`w-6 h-6 ${cat.iconText}`} />
                  </div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <h3 className="text-xl font-bold text-foreground">{cat.title}</h3>
                    <span className="text-xs text-muted-foreground">{cat.titleEN}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{cat.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-white rounded-full px-2 py-1 border border-border text-muted-foreground shadow-sm">
                      {countByCategory(cat.id)} สินค้า
                    </span>
                    <span className={`text-sm font-semibold ${cat.iconText} flex items-center gap-1 group-hover:gap-2 transition-all`}>
                      ดูทั้งหมด <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why K2 */}
        <section className="bg-white border-y border-slate-200 py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-10 text-foreground">ทำไมต้องเลือก K2 Sign Media?</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { icon: "🧮", title: "รู้ราคาทันที", desc: "คำนวณราคาเองได้ ไม่ต้องรอตอบ" },
                { icon: "⚡", title: "ผลิตเร็ว", desc: "บางรายการรับได้ภายใน 1-2 วัน" },
                { icon: "📉", title: "ยิ่งเยอะยิ่งถูก", desc: "ราคาต่อชิ้นลดตามจำนวน" },
                { icon: "💬", title: "ยืนยันทาง LINE", desc: "ส่งใบเสนอราคา + แนบไฟล์ได้เลย" },
              ].map((item) => (
                <div key={item.title} className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-slate-200">
                    {item.icon}
                  </div>
                  <div className="font-bold text-base text-foreground">{item.title}</div>
                  <div className="text-muted-foreground text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center font-bold text-white text-xs">K2</div>
            <span className="text-sm font-semibold text-foreground">K2 Sign Media</span>
            <span className="text-xs text-muted-foreground">บริษัท เคทูไซน์ มีเดีย จำกัด</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-green-600 transition-colors">
              <MessageCircle className="w-3 h-3" /> LINE {CONTACT.lineId}
            </a>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Phone className="w-3 h-3" /> {CONTACT.phone}
            </a>
            <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              {CONTACT.website.replace("https://", "")}
            </a>
          </div>
        </div>
      </footer>

      {/* LINE Floating Button */}
      <a
        href={LINE_GREET}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-all hover:scale-110 active:scale-95"
        title="ติดต่อทาง LINE"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
    </div>
  );
}
