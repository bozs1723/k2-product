// ─────────────────────────────────────────────────────────────
// K2 Sign Media — ข้อมูลติดต่อกลาง (แก้ที่เดียว ใช้ได้ทั้งเว็บ)
// ⚠️ TODO: แก้ค่าด้านล่างให้เป็นข้อมูลจริงของบริษัทก่อนใช้งานจริง
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
    company: "K2 Sign Media",
    companyTH: "เคทูไซน์ มีเดีย",
    website: "https://www.k2sign.com",
    // LINE Official Account ID (ขึ้นต้นด้วย @) — ช่องทางหลักในการรับงาน
    lineId: "@k2sign",
    phone: "0800000000",
    // WhatsApp สำรอง (รหัสประเทศ + เบอร์ ไม่มี +)
    whatsapp: "66800000000",
} as const;

/**
 * สร้างลิงก์เปิดแชต LINE OA พร้อมข้อความตั้งต้น (prefilled)
 * รูปแบบ oaMessage จะเด้งข้อความสรุปราคาเข้าไปในช่องพิมพ์ของลูกค้าให้เลย
 */
export function lineQuoteUrl(message: string): string {
    const id = CONTACT.lineId.replace(/^@/, "");
    return `https://line.me/R/oaMessage/@${id}/?${encodeURIComponent(message)}`;
}

/** ลิงก์เปิดแชต LINE OA เปล่า ๆ (ไม่มีข้อความตั้งต้น) */
export function lineChatUrl(): string {
    const id = CONTACT.lineId.replace(/^@/, "");
    return `https://line.me/R/ti/p/@${id}`;
}

/** ลิงก์ WhatsApp สำรอง */
export function whatsappUrl(message?: string): string {
    const base = `https://wa.me/${CONTACT.whatsapp}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
