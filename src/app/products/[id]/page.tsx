"use client";

import { use, useState, useEffect } from "react";
import { ArrowLeft, Check, Clock, MessageCircle, Package, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_NUMBER = "66800000000";

const CAT: Record<string, { th: string; emoji: string; bgGrad: string; badge: string; badgeText: string }> = {
    signage: { th: "งานป้าย", emoji: "🪧", bgGrad: "from-blue-100 via-cyan-50 to-blue-50", badge: "bg-blue-500", badgeText: "text-blue-700" },
    premium: { th: "ของพรีเมียม", emoji: "🎁", bgGrad: "from-purple-100 via-pink-50 to-purple-50", badge: "bg-purple-500", badgeText: "text-purple-700" },
    garment: { th: "เสื้อผ้า", emoji: "👕", bgGrad: "from-rose-100 via-orange-50 to-rose-50", badge: "bg-rose-500", badgeText: "text-rose-700" },
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const product = products.find((p) => p.id === id);
    const [selections, setSelections] = useState<Record<string, string>>({});
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (product) {
            const init: Record<string, string> = {};
            product.options.forEach((o) => { init[o.id] = o.choices[0].value; });
            setSelections(init);
            setQuantity(product.minOrder);
        }
    }, [product]);

    if (!product) {
        return (
            <div className="flex flex-col min-h-screen items-center justify-center gap-4 bg-slate-50">
                <Package className="w-16 h-16 text-slate-300" />
                <h1 className="text-xl font-bold text-slate-800">ไม่พบสินค้า</h1>
                <Link href="/products" className="text-primary hover:underline text-sm">← กลับไปหน้าสินค้า</Link>
            </div>
        );
    }

    const optionsPrice = product.options.reduce((acc, opt) => {
        const c = opt.choices.find((ch) => ch.value === selections[opt.id]);
        return acc + (c?.priceModifier || 0);
    }, 0);
    const unitPrice = product.basePrice + optionsPrice;
    const totalPrice = unitPrice * quantity;
    const cat = CAT[product.category];

    const waMsg = () => {
        const opts = product.options.map((o) => {
            const c = o.choices.find((ch) => ch.value === selections[o.id]);
            return `• ${o.name}: ${c?.label ?? "-"}`;
        }).join("\n");
        return encodeURIComponent(
            `สวัสดีครับ สนใจสั่งสินค้า K2 Sign Media\n\n📦 สินค้า: ${product.nameTH}\n${opts}\n🔢 จำนวน: ${quantity} ${product.unit}\n💰 ราคาประมาณ: ฿${totalPrice.toLocaleString()} THB\n\nขอสอบถามรายละเอียดเพิ่มเติมครับ`
        );
    };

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
                    <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg()}`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold hover:bg-green-100 transition-colors"
                    >
                        <MessageCircle className="w-3.5 h-3.5" /> ส่งใบเสนอราคา
                    </a>
                </div>
            </header>

            <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Left: Visual */}
                    <div className="space-y-4">
                        <div className={`aspect-square rounded-3xl relative overflow-hidden flex items-center justify-center bg-gradient-to-br ${cat.bgGrad}`}>
                            <div className="relative z-10 text-center px-8">
                                <div className="text-8xl mb-4">{cat.emoji}</div>
                                <h2 className="text-2xl font-bold text-slate-800">{product.nameTH}</h2>
                                <p className="text-slate-500 text-sm mt-1">{product.name}</p>
                            </div>
                            <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-white shadow-sm text-xs font-semibold flex items-center gap-1.5 text-slate-700">
                                <span className={`w-2 h-2 rounded-full ${cat.badge}`} />
                                {cat.th}
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { icon: Clock, label: "ระยะเวลาผลิต", value: `${product.baseProductionDays} วัน` },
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

                        {/* Visual Option Guide Placeholder */}
                        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">OPTION GUIDE <span className="text-sm font-normal text-slate-500 ml-2">ตัวเลือกและสเปคสินค้า</span></h3>

                            {product.options.map((opt) => (
                                <div key={`guide-${opt.id}`} className="mb-6 last:mb-0">
                                    <h4 className="font-medium text-slate-800 mb-3 text-sm">{opt.name}</h4>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {opt.choices.map((choice) => (
                                            <div key={`guide-${choice.value}`} className="flex flex-col items-center gap-2">
                                                <div className="w-full aspect-square rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center relative overflow-hidden group hover:border-primary/30 transition-colors">
                                                    {/* Placeholder icon/image */}
                                                    <div className="text-3xl opacity-20 group-hover:opacity-40 transition-opacity">✨</div>
                                                    <div className="absolute inset-x-0 bottom-0 py-1 bg-white/90 backdrop-blur text-[10px] text-center text-slate-500 font-medium">ดูรูปขยาย</div>
                                                </div>
                                                <div className="text-xs text-slate-700 text-center">{choice.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Right: Configurator & Price (Sticky) */}
                    <div className="flex flex-col relative">
                        <div className="sticky top-24 space-y-6">

                            <div className="mb-2">
                                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-slate-900">{product.nameTH}</h1>
                                <p className="text-base text-slate-500 leading-relaxed">{product.descriptionTH}</p>
                            </div>

                            <div className="space-y-6 flex-1">
                                <AnimatePresence>
                                    {product.options.map((opt) => (
                                        <motion.div key={opt.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <h3 className="font-semibold text-base text-slate-800">{opt.name}</h3>
                                                <span className="text-xs text-slate-400">เลือก 1 ตัวเลือก</span>
                                            </div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                                {opt.choices.map((choice) => {
                                                    const sel = selections[opt.id] === choice.value;
                                                    return (
                                                        <button
                                                            key={choice.value}
                                                            onClick={() => setSelections((p) => ({ ...p, [opt.id]: choice.value }))}
                                                            className={`p-3 rounded-xl border text-left transition-all relative ${sel
                                                                ? "bg-primary/8 border-primary shadow-sm"
                                                                : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                                                                }`}
                                                        >
                                                            <div className={`font-medium text-sm mb-0.5 ${sel ? "text-slate-900" : "text-slate-700"}`}>{choice.label}</div>
                                                            <div className="text-xs text-slate-400">
                                                                {choice.priceModifier > 0 && `+฿${choice.priceModifier.toLocaleString()}`}
                                                                {choice.priceModifier < 0 && `-฿${Math.abs(choice.priceModifier).toLocaleString()}`}
                                                                {choice.priceModifier === 0 && "ราคาปกติ"}
                                                            </div>
                                                            {sel && <Check className="w-3.5 h-3.5 text-primary absolute top-3 right-3" />}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                {/* Quantity */}
                                <div className="pt-4 border-t border-slate-200 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-base text-slate-800">จำนวน</h3>
                                        <span className="text-xs text-slate-400">ขั้นต่ำ {product.minOrder} {product.unit}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setQuantity(Math.max(product.minOrder, quantity - 1))}
                                            disabled={quantity <= product.minOrder}
                                            className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors text-lg font-bold text-slate-800 disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                                        >−</button>
                                        <div className="w-20 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-lg text-slate-900 shadow-sm">
                                            {quantity}
                                        </div>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors text-lg font-bold text-slate-800 shadow-sm"
                                        >+</button>
                                        <span className="text-sm text-slate-400">{product.unit}</span>
                                    </div>
                                </div>

                                {/* Price Card Integrated in Sticky Column */}
                                <div className="mt-8 bg-white border-2 border-primary/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-primary/60"></div>
                                    <div className="mb-5">
                                        <div className="text-xs text-slate-400 mb-1">ราคารวมโดยประมาณ</div>
                                        <motion.div key={totalPrice} initial={{ scale: 1.04 }} animate={{ scale: 1 }}
                                            className="text-4xl font-extrabold text-slate-900">
                                            ฿{totalPrice.toLocaleString()}
                                        </motion.div>
                                        <div className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                                            <span>฿{unitPrice.toLocaleString()} × {quantity} {product.unit}</span>
                                            <span>·</span>
                                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {product.baseProductionDays} วัน</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <a
                                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg()}`}
                                            target="_blank" rel="noopener noreferrer"
                                            className="flex-1 h-12 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-400/20"
                                        >
                                            <MessageCircle className="w-5 h-5" />
                                            สั่งซื้อ / ขอใบเสนอราคา
                                        </a>
                                        <Link href="/products"
                                            className="sm:w-auto px-4 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-200 font-medium flex items-center justify-center gap-2 transition-colors text-sm">
                                            ดูสินค้าอื่น
                                        </Link>
                                    </div>
                                    <p className="text-center text-[10px] text-slate-400 mt-3">
                                        * ราคาเป็นราคาโดยประมาณ ขึ้นอยู่กับรายละเอียดและปริมาณจริง <br />
                                        ** 1 ออเดอร์ = 1 แบบลายพิมพ์ เท่านั้น
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg()}`}
                target="_blank" rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-400/40 transition-all hover:scale-110 active:scale-95"
            >
                <MessageCircle className="w-6 h-6 text-white" />
            </a>
        </div>
    );
}
