"use client";

import { useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Box, Check, ChevronRight, Clock, Layers, MessageCircle, Package, Scissors, Search, Star, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { products, ProductCategory } from "@/data/products";
import { unitPriceForQty } from "@/lib/quote";
import { lineChatUrl } from "@/lib/config";

const LINE_HREF = lineChatUrl();

const CATEGORIES: { id: ProductCategory | "all"; labelTH: string; icon: LucideIcon; activeCls: string; inactiveCls: string }[] = [
    { id: "all", labelTH: "ทั้งหมด", icon: Star, activeCls: "bg-primary text-white border-primary", inactiveCls: "bg-white text-gray-600 border-gray-200 hover:border-gray-300" },
    { id: "signage", labelTH: "งานป้าย", icon: Layers, activeCls: "bg-primary text-white border-primary", inactiveCls: "bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-300" },
    { id: "premium", labelTH: "ของพรีเมียม", icon: Box, activeCls: "bg-primary text-white border-primary", inactiveCls: "bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-300" },
    { id: "garment", labelTH: "เสื้อผ้า", icon: Scissors, activeCls: "bg-primary text-white border-primary", inactiveCls: "bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-300" },
];

const CARD_ACCENT: Record<string, { topBg: string; iconBg: string; iconEmoji: string; linkColor: string }> = {
    signage: { topBg: "bg-gradient-to-r from-blue-400 to-cyan-400", iconBg: "bg-blue-50", iconEmoji: "🪧", linkColor: "text-blue-600" },
    premium: { topBg: "bg-gradient-to-r from-purple-400 to-pink-400", iconBg: "bg-purple-50", iconEmoji: "🎁", linkColor: "text-purple-600" },
    garment: { topBg: "bg-gradient-to-r from-rose-400 to-orange-400", iconBg: "bg-rose-50", iconEmoji: "👕", linkColor: "text-rose-600" },
};

function ProductListContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    // อ่านหมวดจาก URL โดยตรง — รองรับลิงก์ ?category=... จากหน้าแรกและปุ่ม back/forward
    const activeCategory = (searchParams.get("category") as ProductCategory | "all") || "all";
    const setActiveCategory = (cat: ProductCategory | "all") => {
        router.replace(cat === "all" ? "/products" : `/products?category=${cat}`, { scroll: false });
    };
    const [search, setSearch] = useState("");

    const filtered = products.filter((p) => {
        const matchCat = activeCategory === "all" || p.category === activeCategory;
        const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.nameTH.includes(search);
        return matchCat && matchSearch;
    });

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pt-16">
            {/* Header */}
            <header className="fixed top-0 w-full z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
                <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between max-w-7xl">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors border border-slate-200">
                            <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-slate-800 transition-colors" />
                        </div>
                        <span className="text-sm font-medium text-slate-500 group-hover:text-slate-800 transition-colors hidden sm:block">
                            หน้าหลัก
                        </span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center font-bold text-white text-xs shadow-sm">K2</div>
                        <span className="font-bold text-sm text-slate-800">สินค้าทั้งหมด</span>
                    </div>
                    <a
                        href={LINE_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold hover:bg-green-100 transition-colors"
                    >
                        <MessageCircle className="w-3.5 h-3.5" />
                        ติดต่อ LINE
                    </a>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 max-w-7xl">
                {/* Title + Search */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold tracking-tight mb-1 text-slate-900">สินค้าและบริการ</h1>
                    <p className="text-slate-500 text-sm mb-5">เลือกสินค้า ปรับแต่งตัวเลือก และดูราคาแบบ Real-time</p>
                    <div className="relative max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="ค้นหาสินค้า..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full h-10 pl-9 pr-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all shadow-sm"
                        />
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar pb-1">
                    {CATEGORIES.map((cat) => {
                        const count = cat.id === "all" ? products.length : products.filter((p) => p.category === cat.id).length;
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border shadow-sm ${isActive ? cat.activeCls + " shadow-primary/20" : cat.inactiveCls
                                    }`}
                            >
                                <cat.icon className="w-3.5 h-3.5" />
                                {cat.labelTH}
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/25" : "bg-black/6"}`}>
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Grid */}
                <AnimatePresence mode="wait">
                    {filtered.length === 0 ? (
                        <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="text-center py-20 text-slate-400">
                            <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
                            <p>ไม่พบสินค้าที่ค้นหา</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key={activeCategory + search}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                        >
                            {filtered.map((product, i) => {
                                const accent = CARD_ACCENT[product.category];
                                return (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, scale: 0.97 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.25, delay: i * 0.04 }}
                                    >
                                        <Link href={`/products/${product.id}`}>
                                            <div className="group flex flex-col h-full bg-white border border-slate-200 hover:border-primary/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 shadow-sm">
                                                <div className={`h-1.5 w-full ${accent.topBg}`} />
                                                <div className={`h-40 flex items-center justify-center ${accent.iconBg}`}>
                                                    <div className="text-5xl">{accent.iconEmoji}</div>
                                                </div>
                                                <div className="p-4 flex flex-col flex-1">
                                                    <div className="flex items-start justify-between gap-2 mb-1">
                                                        <div>
                                                            <h2 className="font-bold text-sm leading-tight text-slate-900 line-clamp-1">{product.nameTH}</h2>
                                                            <p className="text-xs text-slate-400 mt-0.5">{product.name}</p>
                                                        </div>
                                                        <div className="text-right shrink-0">
                                                            <div className="text-xs text-slate-400">เริ่มต้น</div>
                                                            <div className="text-sm font-bold text-primary">฿{unitPriceForQty(product.tiers, product.minOrder).toLocaleString()}</div>
                                                            <div className="text-xs text-slate-400">/{product.unit}</div>
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-slate-500 line-clamp-2 mb-3 flex-1 leading-relaxed mt-2">
                                                        {product.descriptionTH}
                                                    </p>
                                                    <div className="flex flex-wrap gap-1.5 mb-3">
                                                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                                                            <Clock className="w-3 h-3" /> {product.baseProductionDays} วัน
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                                                            <Check className="w-3 h-3" /> ขั้นต่ำ {product.minOrder} {product.unit}
                                                        </span>
                                                    </div>
                                                    <div className={`mt-auto flex items-center text-xs font-semibold ${accent.linkColor}`}>
                                                        ปรับแต่ง & ดูราคา <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <a
                href={LINE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-400/40 transition-all hover:scale-110 active:scale-95"
            >
                <MessageCircle className="w-6 h-6 text-white" />
            </a>
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-slate-50 text-slate-500">กำลังโหลด...</div>}>
            <ProductListContent />
        </Suspense>
    );
}
