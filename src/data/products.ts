// ═══════════════════════════════════════════════════════════════
// K2 Instant Quote — Product & Pricing Model (MVP)
//
// เริ่มจาก 4 สินค้าที่ "สูตรราคาชัด" เท่านั้น:
//   1) ป้าย QR        (signage)
//   2) พวงกุญแจอะคริลิก (premium)
//   3) เสื้อ DTG       (garment)
//   4) สติ๊กเกอร์       (signage)
// สินค้าอื่น (Acrylic, Light Box, ป้ายร้าน) ค่อยเพิ่มเมื่อระบบนิ่ง
// ═══════════════════════════════════════════════════════════════

export type ProductCategory = "signage" | "premium" | "garment";

/** ราคาต่อหน่วยตามช่วงจำนวน — ยิ่งสั่งเยอะ unitPrice ยิ่งถูก */
export interface PriceTier {
    minQty: number;
    unitPrice: number;
}

/**
 * ตัวเลือกหนึ่งค่า. สูตรคิดราคาต่อหน่วยจะทำตามลำดับ:
 *   unit = (unit + unitAdd) * (unitMultiplier ?? 1)
 * แล้วบวก flatAdd (ค่าครั้งเดียว เช่น ค่าแม่พิมพ์) เข้ายอดรวม
 * และบวก addDays เข้าระยะเวลาผลิต
 */
export interface OptionChoice {
    label: string;
    value: string;
    unitAdd?: number;        // บวกต่อหน่วย (บาท)
    unitMultiplier?: number; // คูณราคาต่อหน่วย (เช่น พิมพ์สองหน้า = 1.5)
    flatAdd?: number;        // ค่าใช้จ่ายครั้งเดียวต่อออเดอร์ (บาท)
    addDays?: number;        // เพิ่มวันผลิต
    note?: string;
}

export interface ProductOption {
    id: string;
    name: string;   // ป้ายภาษาไทย
    hint?: string;
    choices: OptionChoice[];
}

export interface FAQ {
    q: string;
    a: string;
}

export interface Product {
    id: string;
    name: string;     // EN
    nameTH: string;
    category: ProductCategory;
    tagline: string;  // ประโยคขายสั้น ๆ
    description: string;
    descriptionTH: string;
    unit: string;          // เช่น "ชิ้น", "ตัว", "ใบ", "ดวง"
    tiers: PriceTier[];    // เรียง minQty จากน้อยไปมาก
    minOrder: number;
    qtyStep: number;       // ปุ่ม +/- เพิ่มทีละเท่าไร
    baseProductionDays: number;
    setupFee?: number;     // ค่าตั้งงานครั้งเดียว (บาท)
    options: ProductOption[];
    highlights: string[];  // จุดขาย bullet
    faqs: FAQ[];
}

export const products: Product[] = [
    // ───────────────────────────────────────────────
    // 1) ป้าย QR — สูตรง่ายสุด เริ่มก่อน
    // ───────────────────────────────────────────────
    {
        id: "qr-sign",
        name: "QR Code Sign",
        nameTH: "ป้าย QR Code",
        category: "signage",
        tagline: "ป้าย QR รับเงิน/รับรีวิว ผลิตไว ทนแดดทนฝน",
        description:
            "Durable printed QR code signs for payments, reviews, menus, and promotions. Choose size, material, stand, and lamination.",
        descriptionTH:
            "ป้าย QR สำหรับรับชำระเงิน รับรีวิว เมนู หรือโปรโมชัน เลือกขนาด วัสดุ ขาตั้ง และการเคลือบได้ งานคมชัด ทนแดดทนฝน",
        unit: "ชิ้น",
        tiers: [
            { minQty: 1, unitPrice: 490 },
            { minQty: 5, unitPrice: 420 },
            { minQty: 10, unitPrice: 370 },
            { minQty: 20, unitPrice: 330 },
        ],
        minOrder: 1,
        qtyStep: 1,
        baseProductionDays: 3,
        options: [
            {
                id: "size",
                name: "ขนาดป้าย",
                choices: [
                    { label: "A5 (15×21 ซม.)", value: "a5", unitAdd: 0 },
                    { label: "A4 (21×30 ซม.)", value: "a4", unitAdd: 90 },
                    { label: "A3 (30×42 ซม.)", value: "a3", unitAdd: 200 },
                    { label: "A2 (42×59 ซม.)", value: "a2", unitAdd: 420 },
                ],
            },
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "PP สังเคราะห์", value: "pp", unitAdd: 0, note: "น้ำหนักเบา กันน้ำ" },
                    { label: "PVC 3 มม.", value: "pvc", unitAdd: 60, note: "แข็งแรง ตั้งโต๊ะได้" },
                    { label: "ฟิวเจอร์บอร์ด", value: "foamboard", unitAdd: 30 },
                ],
            },
            {
                id: "stand",
                name: "ขาตั้ง",
                choices: [
                    { label: "ไม่มีขาตั้ง", value: "none", unitAdd: 0 },
                    { label: "ขาตั้งเหล็กตัว H", value: "steel_h", unitAdd: 120, addDays: 1 },
                    { label: "ขาตั้งไม้", value: "wood", unitAdd: 150, addDays: 1 },
                ],
            },
            {
                id: "coat",
                name: "การเคลือบ",
                choices: [
                    { label: "ไม่เคลือบ", value: "none", unitAdd: 0 },
                    { label: "เคลือบเงา", value: "glossy", unitAdd: 25 },
                    { label: "เคลือบด้าน UV", value: "matte_uv", unitAdd: 35, addDays: 1 },
                ],
            },
        ],
        highlights: [
            "ผลิตด่วน 1-3 วัน",
            "ทนแดด ทนฝน ใช้กลางแจ้งได้",
            "ยิ่งสั่งเยอะ ราคาต่อชิ้นยิ่งถูก",
        ],
        faqs: [
            { q: "ส่งไฟล์ QR แบบไหน?", a: "ส่งไฟล์ภาพ QR หรือ URL มาทาง LINE ได้เลย ทีมออกแบบจัดวางให้ฟรี" },
            { q: "ใช้กลางแจ้งได้ไหม?", a: "ได้ครับ แนะนำวัสดุ PVC + เคลือบ UV จะทนแดดทนฝนได้นานขึ้น" },
            { q: "มีขั้นต่ำไหม?", a: "ไม่มีขั้นต่ำ สั่ง 1 ชิ้นก็ได้ แต่สั่งหลายชิ้นราคาต่อชิ้นถูกลง" },
        ],
    },

    // ───────────────────────────────────────────────
    // 2) พวงกุญแจอะคริลิก
    // ───────────────────────────────────────────────
    {
        id: "acrylic-keychain",
        name: "Acrylic Keychain",
        nameTH: "พวงกุญแจอะคริลิก",
        category: "premium",
        tagline: "พิมพ์ UV เต็มสี ตัดตามรูป งานสะสม/ของแจกยอดนิยม",
        description:
            "Full-color UV printed acrylic keychains, cut to shape. Single or double-sided, choose hardware and packaging.",
        descriptionTH:
            "พวงกุญแจอะคริลิกพิมพ์ UV เต็มสี ตัดตามรูป เลือกพิมพ์หน้าเดียว/สองหน้า อุปกรณ์ห้อย และแพ็กกิ้งได้ นิยมทำของแจก งานอีเวนต์ และสินค้านักสะสม",
        unit: "ชิ้น",
        tiers: [
            { minQty: 20, unitPrice: 35 },
            { minQty: 50, unitPrice: 28 },
            { minQty: 100, unitPrice: 23 },
            { minQty: 300, unitPrice: 18 },
            { minQty: 500, unitPrice: 15 },
        ],
        minOrder: 20,
        qtyStep: 10,
        baseProductionDays: 3,
        options: [
            {
                id: "size",
                name: "ขนาด (ด้านยาวสุด)",
                choices: [
                    { label: "3 ซม.", value: "3cm", unitAdd: 0 },
                    { label: "4 ซม.", value: "4cm", unitAdd: 5 },
                    { label: "5 ซม.", value: "5cm", unitAdd: 10 },
                    { label: "7 ซม.", value: "7cm", unitAdd: 18 },
                ],
            },
            {
                id: "sides",
                name: "จำนวนหน้าพิมพ์",
                choices: [
                    { label: "พิมพ์หน้าเดียว", value: "single", unitMultiplier: 1 },
                    { label: "พิมพ์สองหน้า", value: "double", unitMultiplier: 1.5, addDays: 1 },
                ],
            },
            {
                id: "ring",
                name: "อุปกรณ์ห้อย",
                choices: [
                    { label: "ห่วงเหล็ก", value: "ring", unitAdd: 0 },
                    { label: "โซ่ + ห่วง", value: "chain", unitAdd: 4 },
                    { label: "พวงกุญแจหมุน", value: "swivel", unitAdd: 8 },
                    { label: "สายคล้องมือถือ", value: "phone_strap", unitAdd: 6 },
                ],
            },
            {
                id: "pack",
                name: "แพ็กกิ้ง",
                choices: [
                    { label: "ไม่แพ็ก (ใส่รวม)", value: "none", unitAdd: 0 },
                    { label: "แพ็กซองใส OPP", value: "opp", unitAdd: 3 },
                    { label: "แพ็กการ์ดพิมพ์", value: "card", unitAdd: 8, addDays: 1 },
                ],
            },
        ],
        highlights: [
            "พิมพ์ UV เต็มสี ตัดตามรูปอิสระ",
            "พิมพ์สองหน้าได้ สีคมทั้งสองด้าน",
            "เหมาะงานอีเวนต์ / ของแจก / สินค้าศิลปิน",
        ],
        faqs: [
            { q: "ไฟล์ต้องเตรียมยังไง?", a: "ส่งไฟล์ PNG พื้นหลังโปร่ง (300dpi) มาทาง LINE ทีมจะวางเส้นตัดให้ก่อนผลิต" },
            { q: "พิมพ์สองหน้าต่างจากหน้าเดียวยังไง?", a: "สองหน้าจะเห็นลายชัดทั้งหน้า-หลัง ราคาคิดเพิ่มประมาณ 1.5 เท่าของหน้าเดียว" },
            { q: "ขั้นต่ำเท่าไร?", a: "ขั้นต่ำ 20 ชิ้น เพิ่มทีละ 10 ชิ้น ยิ่งเยอะยิ่งถูก" },
        ],
    },

    // ───────────────────────────────────────────────
    // 3) เสื้อ DTG
    // ───────────────────────────────────────────────
    {
        id: "dtg-shirt",
        name: "DTG Printed Shirt",
        nameTH: "เสื้อ DTG (พิมพ์ดิจิทัล)",
        category: "garment",
        tagline: "พิมพ์ดิจิทัลลงเสื้อ ไม่มีขั้นต่ำ สีคมเหมือนรูป",
        description:
            "Direct-to-garment digital printing. No minimum order. Print on your own shirts or order shirts from us.",
        descriptionTH:
            "พิมพ์ดิจิทัล DTG ลงเสื้อโดยตรง ความละเอียดสูง ไม่มีขั้นต่ำ พิมพ์ลงเสื้อของลูกค้าหรือสั่งเสื้อจากร้านก็ได้ เลือกตำแหน่ง ขนาดงานพิมพ์ และสีเสื้อ",
        unit: "ตัว",
        // ราคาฐาน = ค่าพิมพ์ A5 1 จุด บนเสื้อของลูกค้า
        tiers: [
            { minQty: 1, unitPrice: 120 },
            { minQty: 10, unitPrice: 100 },
            { minQty: 30, unitPrice: 85 },
            { minQty: 100, unitPrice: 70 },
        ],
        minOrder: 1,
        qtyStep: 1,
        baseProductionDays: 2,
        options: [
            {
                id: "printSize",
                name: "ขนาดงานพิมพ์",
                choices: [
                    { label: "A5 (โลโก้/อกเล็ก)", value: "a5", unitAdd: 0 },
                    { label: "A4 (กลางอก)", value: "a4", unitAdd: 60 },
                    { label: "A3 (เต็มหน้า)", value: "a3", unitAdd: 140 },
                ],
            },
            {
                id: "position",
                name: "ตำแหน่งพิมพ์",
                choices: [
                    { label: "1 จุด", value: "1", unitAdd: 0 },
                    { label: "2 จุด (หน้า + หลัง)", value: "2", unitAdd: 90, addDays: 1 },
                ],
            },
            {
                id: "shirt",
                name: "เสื้อ",
                choices: [
                    { label: "เสื้อของลูกค้า (นำมาเอง)", value: "own", unitAdd: 0 },
                    { label: "เสื้อคอกลม Combed จากร้าน", value: "shop", unitAdd: 130 },
                ],
            },
            {
                id: "color",
                name: "สีเสื้อ",
                choices: [
                    { label: "ขาว", value: "white", unitAdd: 0 },
                    { label: "สี", value: "color", unitAdd: 15 },
                    { label: "ดำ / เข้ม (รองพื้นขาว)", value: "dark", unitAdd: 35 },
                ],
            },
        ],
        highlights: [
            "ไม่มีขั้นต่ำ สั่งตัวเดียวก็ได้",
            "พิมพ์ดิจิทัลสีคม ไล่เฉดได้เหมือนรูป",
            "พิมพ์ลงเสื้อของคุณเอง หรือสั่งเสื้อจากร้าน",
        ],
        faqs: [
            { q: "พิมพ์ลงเสื้อสีเข้มได้ไหม?", a: "ได้ครับ ใช้เทคนิครองพื้นขาว (white underbase) สีงานจะสด แต่คิดเพิ่มเล็กน้อย" },
            { q: "เอาเสื้อมาเองได้ไหม?", a: "ได้ครับ เลือก ‘เสื้อของลูกค้า’ จะคิดเฉพาะค่าพิมพ์ แนะนำผ้าคอตตอนจะติดสีดีสุด" },
            { q: "ไฟล์งานต้องละเอียดแค่ไหน?", a: "แนะนำ PNG พื้นโปร่ง 300dpi ขนาดเท่างานจริง ส่งมาทาง LINE ได้เลย" },
        ],
    },

    // ───────────────────────────────────────────────
    // 4) สติ๊กเกอร์
    // ───────────────────────────────────────────────
    {
        id: "sticker",
        name: "Custom Sticker",
        nameTH: "สติ๊กเกอร์",
        category: "signage",
        tagline: "สติ๊กเกอร์ไดคัทตามรูป กันน้ำ ราคาส่งต่อดวงถูก",
        description:
            "Custom stickers, die-cut to shape. Paper, PP, or PVC. Glossy or matte lamination.",
        descriptionTH:
            "สติ๊กเกอร์พิมพ์ตามแบบ เลือกไดคัทตามรูปหรือตัดตรง วัสดุกระดาษ/PP/PVC กันน้ำ เคลือบเงาหรือด้าน ราคาต่อดวงถูกลงเมื่อสั่งจำนวนมาก",
        unit: "ดวง",
        tiers: [
            { minQty: 50, unitPrice: 9 },
            { minQty: 100, unitPrice: 6 },
            { minQty: 300, unitPrice: 4 },
            { minQty: 500, unitPrice: 3 },
            { minQty: 1000, unitPrice: 2 },
        ],
        minOrder: 50,
        qtyStep: 50,
        baseProductionDays: 2,
        options: [
            {
                id: "size",
                name: "ขนาด",
                choices: [
                    { label: "3×3 ซม.", value: "3x3", unitAdd: 0 },
                    { label: "5×5 ซม.", value: "5x5", unitAdd: 2 },
                    { label: "7×7 ซม.", value: "7x7", unitAdd: 4 },
                    { label: "10×10 ซม.", value: "10x10", unitAdd: 7 },
                ],
            },
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "กระดาษอาร์ตมัน", value: "paper", unitAdd: 0 },
                    { label: "PP กันน้ำ", value: "pp", unitAdd: 1.5 },
                    { label: "PVC ไวนิล", value: "pvc", unitAdd: 2.5, note: "ทนสุด ใช้นอกอาคาร" },
                ],
            },
            {
                id: "diecut",
                name: "การตัด",
                choices: [
                    { label: "ตัดตรง (ไม่ไดคัท)", value: "straight", unitAdd: 0 },
                    {
                        label: "ไดคัทตามรูป",
                        value: "diecut",
                        unitAdd: 1.5,
                        flatAdd: 250,
                        addDays: 1,
                        note: "มีค่าแม่พิมพ์ครั้งเดียว 250฿",
                    },
                ],
            },
            {
                id: "coat",
                name: "เคลือบผิว",
                choices: [
                    { label: "ไม่เคลือบ", value: "none", unitAdd: 0 },
                    { label: "เคลือบเงา", value: "glossy", unitAdd: 1 },
                    { label: "เคลือบด้าน", value: "matte", unitAdd: 1.5 },
                ],
            },
        ],
        highlights: [
            "ไดคัทตามรูปได้อิสระ",
            "วัสดุกันน้ำ PP / PVC ทนทาน",
            "สั่ง 1,000 ดวงขึ้นไป เหลือดวงละ ~2฿",
        ],
        faqs: [
            { q: "ไดคัทตามรูปคิดราคายังไง?", a: "มีค่าแม่พิมพ์ครั้งเดียว 250฿ + ราคาต่อดวงเพิ่มเล็กน้อย ถ้าสั่งซ้ำลายเดิมไม่ต้องจ่ายค่าแม่พิมพ์อีก" },
            { q: "ติดนอกอาคาร/โดนน้ำได้ไหม?", a: "แนะนำ PVC ไวนิล + เคลือบ จะกันน้ำและทนแดดได้ดีที่สุด" },
            { q: "ขั้นต่ำเท่าไร?", a: "ขั้นต่ำ 50 ดวง เพิ่มทีละ 50 ดวง ยิ่งเยอะยิ่งถูกต่อดวง" },
        ],
    },
];

// ── Helpers ──────────────────────────────────────────────────
export const getProductsByCategory = (category: ProductCategory): Product[] =>
    products.filter((p) => p.category === category);

export const getProductById = (id: string): Product | undefined =>
    products.find((p) => p.id === id);
