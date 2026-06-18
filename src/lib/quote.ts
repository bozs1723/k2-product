// ═══════════════════════════════════════════════════════════════
// K2 Instant Quote — Pricing Engine (pure functions, no UI)
//
// สูตรคิดราคา:
//   baseUnit = unitPriceForQty(tiers, qty)        // ราคาต่อหน่วยตามจำนวน
//   ต่อแต่ละ option:  unit = (unit + unitAdd) * (unitMultiplier ?? 1)
//                     flat += flatAdd,  days += addDays
//   subtotal = unit * qty
//   total    = subtotal + flat + setupFee
// ═══════════════════════════════════════════════════════════════

import type { Product, PriceTier } from "@/data/products";

export interface QuoteResult {
    /** ราคาต่อหน่วยตามจำนวน (ก่อนรวม option) */
    baseUnitPrice: number;
    /** ราคาต่อหน่วยหลังรวม option ต่อหน่วยแล้ว */
    unitPrice: number;
    /** ค่าใช้จ่ายครั้งเดียว (ค่าแม่พิมพ์/ค่าตั้งงาน) */
    flatFees: number;
    /** unitPrice * qty */
    subtotal: number;
    /** ยอดรวมประมาณการ (ปัดเป็นจำนวนเต็มบาท) */
    total: number;
    /** ราคาเฉลี่ยต่อหน่วยรวมทุกอย่าง (total / qty) */
    effectiveUnitPrice: number;
    /** ระยะเวลาผลิตโดยประมาณ (วัน) */
    productionDays: number;
}

/** หา unit price ของช่วงจำนวนที่ตรงกับ qty (tier ที่ minQty มากสุดที่ <= qty) */
export function unitPriceForQty(tiers: PriceTier[], qty: number): number {
    let price = tiers[0]?.unitPrice ?? 0;
    for (const tier of tiers) {
        if (qty >= tier.minQty) price = tier.unitPrice;
    }
    return price;
}

/** ราคาต่อหน่วยถูกสุดที่เป็นไปได้ (tier ใหญ่สุด) — ใช้โชว์ "เริ่มต้น" */
export function lowestTierUnitPrice(tiers: PriceTier[]): number {
    return tiers.reduce((min, t) => Math.min(min, t.unitPrice), Infinity);
}

export function calcQuote(
    product: Product,
    selections: Record<string, string>,
    quantity: number,
): QuoteResult {
    const qty = Math.max(quantity, product.minOrder);
    const baseUnitPrice = unitPriceForQty(product.tiers, qty);

    let unit = baseUnitPrice;
    let flat = product.setupFee ?? 0;
    let days = product.baseProductionDays;

    for (const opt of product.options) {
        const choice = opt.choices.find((c) => c.value === selections[opt.id]);
        if (!choice) continue;
        unit = (unit + (choice.unitAdd ?? 0)) * (choice.unitMultiplier ?? 1);
        flat += choice.flatAdd ?? 0;
        days += choice.addDays ?? 0;
    }

    const subtotal = unit * qty;
    const total = Math.round(subtotal + flat);

    return {
        baseUnitPrice,
        unitPrice: Math.round(unit),
        flatFees: flat,
        subtotal: Math.round(subtotal),
        total,
        effectiveUnitPrice: qty > 0 ? Math.round(total / qty) : 0,
        productionDays: days,
    };
}

/** ข้อความสรุปสำหรับส่งเข้า LINE (ลูกค้ายืนยันราคาจริง + แนบไฟล์ในแชต) */
export function buildQuoteMessage(
    product: Product,
    selections: Record<string, string>,
    quantity: number,
    quote: QuoteResult,
    fileName?: string,
): string {
    const optionLines = product.options
        .map((opt) => {
            const choice = opt.choices.find((c) => c.value === selections[opt.id]);
            return `• ${opt.name}: ${choice?.label ?? "-"}`;
        })
        .join("\n");

    const fileLine = fileName
        ? `\n📎 ไฟล์งาน: ${fileName} (จะส่งไฟล์ให้ในแชตนี้)`
        : `\n📎 ไฟล์งาน: จะส่งให้ทาง LINE`;

    return [
        `สวัสดีครับ ขอใบเสนอราคา K2 Sign Media`,
        ``,
        `🧾 สินค้า: ${product.nameTH}`,
        optionLines,
        `🔢 จำนวน: ${quantity.toLocaleString()} ${product.unit}`,
        `💰 ราคาประมาณการ: ฿${quote.total.toLocaleString()} (เฉลี่ย ฿${quote.effectiveUnitPrice.toLocaleString()}/${product.unit})`,
        `⏱️ ระยะเวลาผลิต: ${quote.productionDays} วัน`,
        fileLine,
        ``,
        `รบกวนยืนยันราคาจริงด้วยครับ 🙏`,
    ].join("\n");
}
