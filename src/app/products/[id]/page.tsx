"use client";

import { use, useState, useMemo, useRef } from "react";
import {
    ArrowLeft, Check, Clock, MessageCircle, Package, ShoppingBag,
    Upload, TrendingDown, ChevronDown, FileText, Sparkles,
} from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { calcQuote, buildQuoteMessage } from "@/lib/quote";
import { lineQuoteUrl, whatsappUrl } from "@/lib/config";
import { motion, AnimatePresence } from "framer-motion";

const CAT: Record<string, { th: string; emoji: string; bgGrad: string; badge: string }> = {
    signage: { th: "งานป้าย", emoji: "🪧", bgGrad: "from-blue-100 via-cyan-50 to-blue-50", badge: "bg-blue-500" },
    premium: { th: "ของพรีเมียม", emoji: "🎁", bgGrad: "from-purple-100 via-pink-50 to-purple-50", badge: "bg-purple-500" },
    garment: { th: "เสื้อผ้า", emoji: "👕", bgGrad: "from-rose-100 via-orange-50 to-rose-50", badge: "bg-rose-500" },
};

/** ป้ายราคาของแต่ละตัวเลือก */
function choiceBadge(c: { unitAdd?: number; unitMultiplier?: number; flatAdd?: number }) {
    const parts: string[] = [];
    if (c.unitMultiplier && c.unitMultiplier !== 1) parts.push(`×${c.unitMultiplier}`);
    if (c.unitAdd && c.unitAdd > 0) parts.push(`+฿${c.unitAdd.toLocaleString()}/ชิ้น`);
    if (c.flatAdd && c.flatAdd > 0) parts.push(`+฿${c.flatAdd.toLocaleString()} ครั้งเดียว`);
    return parts.length ? parts.join(" ") : "ราคาปกติ";
}

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const product = products.find((p) => p.id === id);
    const [selections, setSelections] = useState<Record<string, string>>(() => {
        const init: Record<string, string> = {};
        product?.options.forEach((o) => { init[o.id] = o.choices[0].value; });
        return init;
    });
    const [quantity, setQuantity] = useState(() => product?.minOrder ?? 1);
    const [qtyInput, setQtyInput] = useState(() => String(product?.minOrder ?? 1));
    const [fileName, setFileName] = useState<string>("");
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const fileRef = useRef<HTMLInputElement>(null);

    const quote = useMemo(
        () => (product ? calcQuote(product, selections, quantity) : null),
        [product, selections, quantity],
    );

    if (!product || !quote) {
        return (
            <div className="flex flex-col min-h-screen items-center justify-center gap-4 bg-slate-50">
                <Package className="w-16 h-16 text-slate-300" />
                <h1 className="text-xl font-bold text-slate-800">ไม่พบสินค้า</h1>
                <Link href="/products" className="text-primary hover:underline text-sm">← กลับไปหน้าสินค้า</Link>
            </div>
        );
    }

    const cat = CAT[product.category];
    const message = buildQuoteMessage(product, selections, quantity, quote, fileName);
    const lineHref = lineQuoteUrl(message);
    const waHref = whatsappUrl(message);

    const commitQty = (raw: string) => {
        const n = parseInt(raw.replace(/[^0-9]/g, ""), 10);
        const next = isNaN(n) ? product.minOrder : Math.max(product.minOrder, n);
        setQuantity(next);
        setQtyInput(String(next));
    };

    const stepQty = (dir: 1 | -1) => {
        const next = Math.max(product.minOrder, quantity + dir * product.qtyStep);
        setQuantity(next);
        setQtyInput(String(next));
    };

    // tier ที่ถัดไป — โชว์ "สั่งอีก N ชิ้น ลดเหลือ ฿X/ชิ้น"
    const nextTier = product.tiers.find((t) => t.minQty > quantity);

    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pt-16">
            {/* Header */}
            <header className="fixed top-0 w-full z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
                <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between max-w-7xl">
                    <Link href="/products" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors border border-slate-200">
                            <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-slate-800 transition-colors" />
                        </div>
                        <span className="text-sm text-slate-500 group-hover:text-slate-800 transition-colors hidden sm:block">กลับหน้าสินค้า</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center font-bold text-white text-xs">K2</div>
                        <span className="font-bold text-sm text-slate-800">{cat.th}</span>
                    </div>
                    <a href={lineHref} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold hover:bg-green-100 transition-colors">
                        <MessageCircle className="w-3.5 h-3.5" /> ขอใบเสนอราคา
                    </a>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Left: Visual + selling info */}
                    <div className="space-y-4">
                        <div className={`aspect-square rounded-3xl relative overflow-hidden flex items-center justify-center bg-gradient-to-br ${cat.bgGrad}`}>
                            <div className="relative z-10 text-center px-8">
                                <div className="text-8xl mb-4">{cat.emoji}</div>
                                <h2 className="text-2xl font-bold text-slate-800">{product.nameTH}</h2>
                                <p className="text-slate-500 text-sm mt-1">{product.name}</p>
                            </div>
                            <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-white shadow-sm text-xs font-semibold flex items-center gap-1.5 text-slate-700">
                                <span className={`w-2 h-2 rounded-full ${cat.badge}`} /> {cat.th}
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { icon: Clock, label: "ระยะเวลาผลิต", value: `${product.baseProductionDays}+ วัน` },
                                { icon: Package, label: "สั่งขั้นต่ำ", value: `${product.minOrder} ${product.unit}` },
                                { icon: ShoppingBag, label: "หน่วย", value: product.unit },
                            ].map((item) => (
                                <div key={item.label} className="flex flex-col items-center justify-center bg-white border border-slate-200 rounded-xl p-3 text-center shadow-sm">
                                    <item.icon className="w-4 h-4 text-slate-400 mb-1" />
                                    <div className="text-xs text-slate-400 mb-0.5">{item.label}</div>
                                    <div className="text-sm font-bold text-slate-800">{item.value}</div>
                                </div>
                            ))}
                        </div>

                        {/* Highlights */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                            <div className="space-y-2.5">
                                {product.highlights.map((h) => (
                                    <div key={h} className="flex items-center gap-2.5 text-sm text-slate-700">
                                        <span className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </span>
                                        {h}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Tier table — ยิ่งเยอะยิ่งถูก */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                                <TrendingDown className="w-4 h-4 text-primary" /> ยิ่งสั่งเยอะ ยิ่งถูกต่อ{product.unit}
                            </h3>
                            <div className="space-y-1.5">
                                {product.tiers.map((t, i) => {
                                    const upper = product.tiers[i + 1];
                                    const active = quantity >= t.minQty && (!upper || quantity < upper.minQty);
                                    return (
                                        <div key={t.minQty}
                                            className={`flex items-center justify-between text-sm px-3 py-2 rounded-lg border ${active ? "bg-primary/5 border-primary/30" : "border-transparent"}`}>
                                            <span className={active ? "font-semibold text-slate-900" : "text-slate-500"}>
                                                {t.minQty.toLocaleString()}{upper ? `–${(upper.minQty - 1).toLocaleString()}` : "+"} {product.unit}
                                            </span>
                                            <span className={active ? "font-bold text-primary" : "text-slate-500"}>
                                                ฿{t.unitPrice.toLocaleString()}/{product.unit}
                                                {active && <Check className="w-3.5 h-3.5 inline ml-1.5" />}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* FAQ */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900 mb-3">คำถามที่พบบ่อย</h3>
                            <div className="divide-y divide-slate-100">
                                {product.faqs.map((f, i) => (
                                    <div key={i} className="py-2">
                                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                            className="w-full flex items-center justify-between gap-2 text-left text-sm font-medium text-slate-800 py-1">
                                            {f.q}
                                            <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                                        </button>
                                        <AnimatePresence>
                                            {openFaq === i && (
                                                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }} className="text-xs text-slate-500 leading-relaxed overflow-hidden">
                                                    {f.a}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Configurator & Price (Sticky) */}
                    <div className="flex flex-col relative">
                        <div className="sticky top-24 space-y-6">
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 text-primary text-xs font-semibold mb-3">
                                    <Sparkles className="w-3 h-3" /> คำนวณราคาทันที
                                </div>
                                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-900">{product.nameTH}</h1>
                                <p className="text-base text-slate-500 leading-relaxed">{product.descriptionTH}</p>
                            </div>

                            <div className="space-y-6">
                                {product.options.map((opt) => (
                                    <div key={opt.id} className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-semibold text-base text-slate-800">{opt.name}</h3>
                                            <span className="text-xs text-slate-400">เลือก 1 ตัวเลือก</span>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                            {opt.choices.map((choice) => {
                                                const sel = selections[opt.id] === choice.value;
                                                return (
                                                    <button key={choice.value}
                                                        onClick={() => setSelections((p) => ({ ...p, [opt.id]: choice.value }))}
                                                        className={`p-3 rounded-xl border text-left transition-all relative ${sel ? "bg-primary/8 border-primary shadow-sm" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"}`}>
                                                        <div className={`font-medium text-sm mb-0.5 ${sel ? "text-slate-900" : "text-slate-700"}`}>{choice.label}</div>
                                                        <div className="text-[11px] text-slate-400">{choiceBadge(choice)}</div>
                                                        {choice.note && <div className="text-[10px] text-slate-400 mt-0.5">{choice.note}</div>}
                                                        {sel && <Check className="w-3.5 h-3.5 text-primary absolute top-3 right-3" />}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}

                                {/* Quantity */}
                                <div className="pt-4 border-t border-slate-200 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-base text-slate-800">จำนวน</h3>
                                        <span className="text-xs text-slate-400">ขั้นต่ำ {product.minOrder} · เพิ่มทีละ {product.qtyStep} {product.unit}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => stepQty(-1)} disabled={quantity <= product.minOrder}
                                            className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors text-lg font-bold text-slate-800 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm">−</button>
                                        <input type="text" inputMode="numeric" value={qtyInput}
                                            onChange={(e) => setQtyInput(e.target.value)}
                                            onBlur={(e) => commitQty(e.target.value)}
                                            onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
                                            className="w-24 h-11 rounded-xl bg-white border border-slate-200 text-center font-bold text-lg text-slate-900 shadow-sm focus:outline-none focus:border-primary/50" />
                                        <button onClick={() => stepQty(1)}
                                            className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors text-lg font-bold text-slate-800 shadow-sm">+</button>
                                        <span className="text-sm text-slate-400">{product.unit}</span>
                                    </div>
                                    {nextTier && (
                                        <p className="text-xs text-primary/80 flex items-center gap-1">
                                            <TrendingDown className="w-3 h-3" />
                                            สั่งอีก {(nextTier.minQty - quantity).toLocaleString()} {product.unit} ลดเหลือ ฿{nextTier.unitPrice.toLocaleString()}/{product.unit}
                                        </p>
                                    )}
                                </div>

                                {/* File upload */}
                                <div className="space-y-2">
                                    <h3 className="font-semibold text-base text-slate-800">ไฟล์งาน <span className="text-xs font-normal text-slate-400">(ไม่บังคับ)</span></h3>
                                    <input ref={fileRef} type="file" className="hidden"
                                        accept="image/*,.pdf,.ai,.psd,.zip"
                                        onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                                    <button onClick={() => fileRef.current?.click()}
                                        className="w-full h-12 rounded-xl border-2 border-dashed border-slate-200 hover:border-primary/40 hover:bg-primary/[0.02] transition-colors flex items-center justify-center gap-2 text-sm text-slate-500">
                                        {fileName ? (
                                            <><FileText className="w-4 h-4 text-primary" /><span className="text-slate-700 font-medium truncate max-w-[200px]">{fileName}</span></>
                                        ) : (
                                            <><Upload className="w-4 h-4" /> เลือกไฟล์งาน (PNG / PDF / AI)</>
                                        )}
                                    </button>
                                    <p className="text-[11px] text-slate-400">* เลือกไฟล์เพื่อแนบชื่อในใบเสนอราคา แล้วส่งไฟล์จริงให้เราทาง LINE ได้เลย</p>
                                </div>

                                {/* Price Card */}
                                <div className="mt-4 bg-white border-2 border-primary/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-primary/60" />
                                    <div className="mb-5">
                                        <div className="text-xs text-slate-400 mb-1">ราคาประมาณการ</div>
                                        <motion.div key={quote.total} initial={{ scale: 1.04 }} animate={{ scale: 1 }}
                                            className="text-4xl font-extrabold text-slate-900">
                                            ฿{quote.total.toLocaleString()}
                                        </motion.div>
                                        <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                                            <span>เฉลี่ย ฿{quote.effectiveUnitPrice.toLocaleString()}/{product.unit} × {quantity.toLocaleString()} {product.unit}</span>
                                            {quote.flatFees > 0 && <span>+ ค่าตั้งงาน ฿{quote.flatFees.toLocaleString()}</span>}
                                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {quote.productionDays} วัน</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <a href={lineHref} target="_blank" rel="noopener noreferrer"
                                            className="h-12 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-400/20">
                                            <MessageCircle className="w-5 h-5" /> สั่งผลิต / ขอใบเสนอราคา (LINE)
                                        </a>
                                        <div className="flex gap-2">
                                            <a href={waHref} target="_blank" rel="noopener noreferrer"
                                                className="flex-1 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 font-medium flex items-center justify-center gap-1.5 transition-colors text-xs">
                                                สอบถาม WhatsApp
                                            </a>
                                            <Link href="/products"
                                                className="flex-1 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 font-medium flex items-center justify-center gap-1.5 transition-colors text-xs">
                                                ดูสินค้าอื่น
                                            </Link>
                                        </div>
                                    </div>
                                    <p className="text-center text-[10px] text-slate-400 mt-3">
                                        * ราคาโดยประมาณ ยืนยันราคาจริงอีกครั้งทาง LINE <br />
                                        ** 1 ออเดอร์ = 1 แบบลายพิมพ์
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <a href={lineHref} target="_blank" rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-400/40 transition-all hover:scale-110 active:scale-95">
                <MessageCircle className="w-6 h-6 text-white" />
            </a>
        </div>
    );
}
