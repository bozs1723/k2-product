export type ProductCategory = "signage" | "premium" | "garment";

export interface ProductOption {
    id: string;
    name: string;
    choices: {
        label: string;
        value: string;
        priceModifier: number;
    }[];
}

export interface Product {
    id: string;
    name: string;
    nameTH: string;
    category: ProductCategory;
    description: string;
    descriptionTH: string;
    basePrice: number;
    unit: string; // e.g., "ชิ้น", "ตัว", "ใบ"
    minOrder: number;
    baseProductionDays: number;
    images: string[];
    options: ProductOption[];
}

export const products: Product[] = [
    // ═══════════════════════════════════════════
    // SIGNAGE
    // ═══════════════════════════════════════════
    {
        id: "sign-3d-acrylic",
        name: "3D Acrylic LED Sign",
        nameTH: "ป้าย 3D อะคริลิค LED",
        category: "signage",
        description: "Premium laser-cut acrylic letters with LED backlighting. Perfect for storefronts, corporate lobbies, and events.",
        descriptionTH: "ป้ายอักษร 3D อะคริลิคตัดเลเซอร์พร้อมแสงไฟ LED เหมาะสำหรับหน้าร้าน ล็อบบี้บริษัท และงานอีเวนต์",
        basePrice: 5000,
        unit: "ชุด",
        minOrder: 1,
        baseProductionDays: 7,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "size",
                name: "ขนาด",
                choices: [
                    { label: "เล็ก (50 ซม.)", value: "sm", priceModifier: 0 },
                    { label: "กลาง (100 ซม.)", value: "md", priceModifier: 3000 },
                    { label: "ใหญ่ (200 ซม.)", value: "lg", priceModifier: 8000 },
                ],
            },
            {
                id: "led",
                name: "แสงไฟ LED",
                choices: [
                    { label: "ไม่มีไฟ", value: "none", priceModifier: 0 },
                    { label: "ไฟขาวด้านหลัง", value: "white", priceModifier: 1500 },
                    { label: "RGB หลากสี", value: "rgb", priceModifier: 2500 },
                ],
            },
        ],
    },
    {
        id: "sign-inkjet-banner",
        name: "Inkjet Banner / Flex Sign",
        nameTH: "ป้ายไวนิล / ป้าย Flex",
        category: "signage",
        description: "Full-color inkjet printed vinyl banners. Durable, weather-resistant, available in any size.",
        descriptionTH: "ป้ายไวนิลพิมพ์อิงค์เจ็ทสีสด คงทน กันน้ำ ทำได้ทุกขนาด",
        basePrice: 200,
        unit: "ตร.ม.",
        minOrder: 1,
        baseProductionDays: 1,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "ไวนิล (Vinyl)", value: "vinyl", priceModifier: 0 },
                    { label: "ผ้า (Fabric)", value: "fabric", priceModifier: 100 },
                    { label: "ฟิวเจอร์บอร์ด (Foamboard)", value: "foamboard", priceModifier: 80 },
                ],
            },
            {
                id: "finishing",
                name: "การตกแต่ง",
                choices: [
                    { label: "ตอกตาไก่", value: "eyelet", priceModifier: 0 },
                    { label: "เย็บขอบ", value: "hem", priceModifier: 50 },
                ],
            },
        ],
    },
    {
        id: "sign-uv-rigid",
        name: "UV Print on Rigid Material",
        nameTH: "งานพิมพ์ UV บนวัสดุแข็ง",
        category: "signage",
        description: "UV direct printing on acrylic, Plaswood, wood, metal, and glass for durable, high-resolution results.",
        descriptionTH: "พิมพ์ UV โดยตรงบนอะคริลิค พลาสวู้ด ไม้ โลหะ และกระจก ให้สีสดคมชัดและทนทาน",
        basePrice: 350,
        unit: "ชิ้น",
        minOrder: 1,
        baseProductionDays: 2,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "อะคริลิค", value: "acrylic", priceModifier: 0 },
                    { label: "พลาสวู้ด", value: "plaswood", priceModifier: -50 },
                    { label: "ไม้", value: "wood", priceModifier: 100 },
                    { label: "โลหะ", value: "metal", priceModifier: 200 },
                ],
            },
        ],
    },
    {
        id: "sign-sticker-label",
        name: "Custom Sticker & Product Label",
        nameTH: "สติ๊กเกอร์ / ฉลากสินค้า",
        category: "signage",
        description: "Custom die-cut stickers and product labels. UV printed for vibrant, durable results.",
        descriptionTH: "สติ๊กเกอร์ตัดตามรูปและฉลากสินค้า พิมพ์ UV สวยงามคงทน",
        basePrice: 5,
        unit: "ชิ้น",
        minOrder: 50,
        baseProductionDays: 2,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "ไวนิล (กันน้ำ)", value: "vinyl", priceModifier: 0 },
                    { label: "กระดาษเคลือบ", value: "paper", priceModifier: -2 },
                    { label: "เงิน (Silver Foil)", value: "silver", priceModifier: 3 },
                ],
            },
            {
                id: "finish",
                name: "ผิวสำเร็จ",
                choices: [
                    { label: "เงา (Glossy)", value: "glossy", priceModifier: 0 },
                    { label: "ด้าน (Matte)", value: "matte", priceModifier: 1 },
                ],
            },
        ],
    },
    {
        id: "sign-table-standee",
        name: "Table Standee / Menu Board",
        nameTH: "ป้ายตั้งโต๊ะ / เมนูบอร์ด",
        category: "signage",
        description: "Acrylic or aluminum table standees for restaurants, cafes, and events. Single or double-sided.",
        descriptionTH: "ป้ายตั้งโต๊ะอะคริลิคหรืออะลูมิเนียม เหมาะสำหรับร้านอาหาร คาเฟ่ งานอีเวนต์ แบบหน้าเดียวหรือสองหน้า",
        basePrice: 120,
        unit: "ชิ้น",
        minOrder: 1,
        baseProductionDays: 2,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "size",
                name: "ขนาด",
                choices: [
                    { label: "A5", value: "a5", priceModifier: 0 },
                    { label: "A4", value: "a4", priceModifier: 60 },
                    { label: "A3", value: "a3", priceModifier: 120 },
                ],
            },
            {
                id: "sides",
                name: "หน้า",
                choices: [
                    { label: "หน้าเดียว", value: "single", priceModifier: 0 },
                    { label: "สองหน้า", value: "double", priceModifier: 50 },
                ],
            },
        ],
    },

    // ═══════════════════════════════════════════
    // PREMIUM / GIVEAWAY
    // ═══════════════════════════════════════════
    {
        id: "premium-mug",
        name: "Screen-Printed Ceramic Mug",
        nameTH: "แก้วมัคสกรีน",
        category: "premium",
        description: "High-quality ceramic mugs with custom logo screen printing. Perfect for coffee shops and corporate giveaways.",
        descriptionTH: "แก้วเซรามิคคุณภาพดีพิมพ์สกรีนโลโก้แบบกำหนดเอง เหมาะสำหรับคาเฟ่และของพรีเมียมองค์กร",
        basePrice: 120,
        unit: "ใบ",
        minOrder: 12,
        baseProductionDays: 5,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "color",
                name: "สีแก้ว",
                choices: [
                    { label: "ขาว", value: "white", priceModifier: 0 },
                    { label: "ดำ", value: "black", priceModifier: 20 },
                    { label: "พาสเทล", value: "pastel", priceModifier: 30 },
                ],
            },
            {
                id: "print_sides",
                name: "จำนวนหน้าพิมพ์",
                choices: [
                    { label: "1 หน้า", value: "1side", priceModifier: 0 },
                    { label: "2 หน้า", value: "2side", priceModifier: 40 },
                ],
            },
        ],
    },
    {
        id: "premium-tumbler",
        name: "Vacuum Insulated Tumbler",
        nameTH: "แก้วเก็บอุณหภูมิ / กระบอกน้ำ",
        category: "premium",
        description: "Stainless steel double-wall vacuum tumbler with logo engraving or screen print. Keeps drinks hot/cold for hours.",
        descriptionTH: "กระบอกน้ำสแตนเลสผนังสองชั้น สกรีนโลโก้หรือแกะสลัก เก็บอุณหภูมิได้นาน",
        basePrice: 350,
        unit: "ใบ",
        minOrder: 12,
        baseProductionDays: 5,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "color",
                name: "สีกระบอก",
                choices: [
                    { label: "ดำด้าน (Matte Black)", value: "black", priceModifier: 0 },
                    { label: "สีเงิน (Silver)", value: "silver", priceModifier: 0 },
                    { label: "โรสโกลด์ (Rose Gold)", value: "rosegold", priceModifier: 50 },
                    { label: "ขาว (White)", value: "white", priceModifier: 0 },
                ],
            },
            {
                id: "branding",
                name: "การพิมพ์โลโก้",
                choices: [
                    { label: "สกรีน 1 หน้า", value: "print1", priceModifier: 0 },
                    { label: "สกรีน 2 หน้า", value: "print2", priceModifier: 80 },
                    { label: "แกะสลักเลเซอร์", value: "engrave", priceModifier: 100 },
                ],
            },
        ],
    },
    {
        id: "premium-keychain-acrylic",
        name: "Custom Acrylic Keychain",
        nameTH: "พวงกุญแจอะคริลิค",
        category: "premium",
        description: "Full-color UV printed acrylic keychains in custom shapes. Popular for events, brands, and fan merchandise.",
        descriptionTH: "พวงกุญแจอะคริลิคพิมพ์ UV สีสด ตัดตามรูปที่ต้องการ นิยมสำหรับงานอีเวนต์ แบรนด์ และสินค้านักสะสม",
        basePrice: 35,
        unit: "ชิ้น",
        minOrder: 20,
        baseProductionDays: 3,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "thickness",
                name: "ความหนา",
                choices: [
                    { label: "3 มม.", value: "3mm", priceModifier: 0 },
                    { label: "5 มม.", value: "5mm", priceModifier: 10 },
                ],
            },
            {
                id: "finish",
                name: "ผิวอะคริลิค",
                choices: [
                    { label: "ใส", value: "clear", priceModifier: 0 },
                    { label: "ขุ่น (Frosted)", value: "frosted", priceModifier: 5 },
                    { label: "ดำ", value: "black", priceModifier: 5 },
                ],
            },
        ],
    },
    {
        id: "premium-badge-pin",
        name: "Custom Badge / Pin",
        nameTH: "เข็มกลัด / Badge",
        category: "premium",
        description: "Full-color printed badges and pins for events, name tags, and promotional giveaways.",
        descriptionTH: "เข็มกลัด/แบดจ์พิมพ์เต็มสี สำหรับงานอีเวนต์ ป้ายชื่อ และของแจกโปรโมชัน",
        basePrice: 25,
        unit: "ชิ้น",
        minOrder: 50,
        baseProductionDays: 3,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "shape",
                name: "รูปทรง",
                choices: [
                    { label: "วงกลม 32 มม.", value: "circle32", priceModifier: 0 },
                    { label: "วงกลม 44 มม.", value: "circle44", priceModifier: 5 },
                    { label: "ตามรูปแบบ", value: "custom", priceModifier: 10 },
                ],
            },
        ],
    },
    {
        id: "premium-tote-bag",
        name: "Custom Tote Bag",
        nameTH: "กระเป๋าผ้าสกรีน",
        category: "premium",
        description: "Eco-friendly custom printed tote bags. Available in spunbond, canvas, nylon, and 600D polyester.",
        descriptionTH: "กระเป๋าผ้าสกรีนโลโก้แบบครบ มีทั้งสปันบอนด์ แคนวาส ผ้าร่ม และ 600D",
        basePrice: 60,
        unit: "ใบ",
        minOrder: 50,
        baseProductionDays: 7,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "material",
                name: "วัสดุ",
                choices: [
                    { label: "สปันบอนด์", value: "spunbond", priceModifier: 0 },
                    { label: "แคนวาส", value: "canvas", priceModifier: 40 },
                    { label: "ผ้าดิบ (Natural Cotton)", value: "raw_cotton", priceModifier: 30 },
                    { label: "600D โพลีเอสเตอร์", value: "600d", priceModifier: 50 },
                    { label: "ผ้าร่ม (พับเก็บได้)", value: "nylon_foldable", priceModifier: 35 },
                ],
            },
            {
                id: "print",
                name: "การสกรีน",
                choices: [
                    { label: "1 สี 1 ด้าน", value: "1c1s", priceModifier: 0 },
                    { label: "2 สี 1 ด้าน", value: "2c1s", priceModifier: 15 },
                    { label: "เต็มสี (Full Color)", value: "fullcolor", priceModifier: 40 },
                ],
            },
        ],
    },
    {
        id: "premium-fan",
        name: "Promotional Fan",
        nameTH: "พัดโฆษณา",
        category: "premium",
        description: "Custom printed promotional fans. Available as flat plastic fans or spring-handle fans.",
        descriptionTH: "พัดโฆษณาพิมพ์ตามสั่ง มีแบบพัดพลาสติกและพัดสปริง",
        basePrice: 20,
        unit: "อัน",
        minOrder: 100,
        baseProductionDays: 5,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "type",
                name: "ประเภทพัด",
                choices: [
                    { label: "พัดพลาสติก", value: "plastic", priceModifier: 0 },
                    { label: "พัดสปริง", value: "spring", priceModifier: 15 },
                ],
            },
        ],
    },
    {
        id: "premium-notebook-pen",
        name: "Branded Notebook & Pen Set",
        nameTH: "สมุดโน้ต / ปากกา / เครื่องเขียน",
        category: "premium",
        description: "Custom branded notebooks, pens, and stationery sets for corporate gifting.",
        descriptionTH: "สมุดโน้ต ปากกา และเซ็ตเครื่องเขียนพิมพ์โลโก้สำหรับของขวัญองค์กร",
        basePrice: 45,
        unit: "ชิ้น",
        minOrder: 50,
        baseProductionDays: 7,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "type",
                name: "ประเภท",
                choices: [
                    { label: "ปากกา", value: "pen", priceModifier: 0 },
                    { label: "สมุดโน้ต A5", value: "notebook_a5", priceModifier: 40 },
                    { label: "เซ็ต (สมุด + ปากกา)", value: "set", priceModifier: 70 },
                ],
            },
        ],
    },
    {
        id: "premium-packaging-box",
        name: "Custom Packaging Box",
        nameTH: "กล่องบรรจุภัณฑ์",
        category: "premium",
        description: "Full-color printed custom packaging boxes for products and corporate gifts.",
        descriptionTH: "กล่องบรรจุภัณฑ์พิมพ์เต็มสีตามแบบ สำหรับสินค้าและของขวัญองค์กร",
        basePrice: 25,
        unit: "ใบ",
        minOrder: 100,
        baseProductionDays: 10,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "size",
                name: "ขนาด",
                choices: [
                    { label: "เล็ก", value: "sm", priceModifier: 0 },
                    { label: "กลาง", value: "md", priceModifier: 20 },
                    { label: "ใหญ่", value: "lg", priceModifier: 50 },
                ],
            },
            {
                id: "finish",
                name: "ผิวสำเร็จ",
                choices: [
                    { label: "เคลือบเงา", value: "glossy", priceModifier: 0 },
                    { label: "เคลือบด้าน", value: "matte", priceModifier: 10 },
                    { label: "ปั๊มฟอยล์ทอง", value: "gold_foil", priceModifier: 50 },
                ],
            },
        ],
    },

    // ═══════════════════════════════════════════
    // GARMENT / SCREEN PRINTING
    // ═══════════════════════════════════════════
    {
        id: "garment-tshirt-dtg",
        name: "DTG Printed T-Shirt",
        nameTH: "เสื้อยืด DTG (พิมพ์ดิจิทัล ไม่มีขั้นต่ำ)",
        category: "garment",
        description: "Export-grade 100% Cotton Combed T-Shirt with high-resolution Direct To Garment digital printing. No minimum order.",
        descriptionTH: "เสื้อยืดผ้าคอมบ์ 100% ส่งออก พิมพ์ดิจิทัล DTG ความละเอียดสูง ไม่มีขั้นต่ำ",
        basePrice: 250,
        unit: "ตัว",
        minOrder: 1,
        baseProductionDays: 2,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "color",
                name: "สีเสื้อ",
                choices: [
                    { label: "ขาว", value: "white", priceModifier: 0 },
                    { label: "ดำ", value: "black", priceModifier: 0 },
                    { label: "กรมท่า (Navy)", value: "navy", priceModifier: 0 },
                    { label: "เทา", value: "gray", priceModifier: 0 },
                ],
            },
            {
                id: "size",
                name: "ไซส์",
                choices: [
                    { label: "S", value: "S", priceModifier: 0 },
                    { label: "M", value: "M", priceModifier: 0 },
                    { label: "L", value: "L", priceModifier: 0 },
                    { label: "XL", value: "XL", priceModifier: 50 },
                    { label: "XXL", value: "XXL", priceModifier: 100 },
                ],
            },
        ],
    },
    {
        id: "garment-tshirt-screen",
        name: "Screen Printed T-Shirt (Bulk)",
        nameTH: "เสื้อยืดสกรีน (ออเดอร์โรงงาน)",
        category: "garment",
        description: "Bulk screen-printed round-neck T-shirts for events, uniforms, and promotions. Best value for large quantities.",
        descriptionTH: "เสื้อยืดคอกลมสกรีนจำนวนมาก เหมาะสำหรับงานอีเวนต์ ชุดยูนิฟอร์ม และโปรโมชัน คุ้มค่าสำหรับจำนวนมาก",
        basePrice: 150,
        unit: "ตัว",
        minOrder: 24,
        baseProductionDays: 7,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "colors",
                name: "จำนวนสีที่สกรีน",
                choices: [
                    { label: "1 สี", value: "1c", priceModifier: 0 },
                    { label: "2 สี", value: "2c", priceModifier: 30 },
                    { label: "เต็มสี (Sublimation)", value: "sub", priceModifier: 80 },
                ],
            },
            {
                id: "size",
                name: "ไซส์",
                choices: [
                    { label: "S", value: "S", priceModifier: 0 },
                    { label: "M", value: "M", priceModifier: 0 },
                    { label: "L", value: "L", priceModifier: 0 },
                    { label: "XL", value: "XL", priceModifier: 20 },
                    { label: "XXL", value: "XXL", priceModifier: 50 },
                ],
            },
        ],
    },
    {
        id: "garment-polo",
        name: "Custom Polo Shirt",
        nameTH: "เสื้อโปโลสกรีน / ปัก",
        category: "garment",
        description: "Corporate polo shirts with custom logo screen print or embroidery. Available in multiple fabric weights.",
        descriptionTH: "เสื้อโปโลสำหรับองค์กรพิมพ์สกรีนหรือปักโลโก้ มีหลายน้ำหนักผ้าให้เลือก",
        basePrice: 280,
        unit: "ตัว",
        minOrder: 12,
        baseProductionDays: 10,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "branding",
                name: "การตกแต่งโลโก้",
                choices: [
                    { label: "สกรีนปก/อก", value: "screen", priceModifier: 0 },
                    { label: "ปัก (Embroidery)", value: "embroidery", priceModifier: 80 },
                ],
            },
            {
                id: "size",
                name: "ไซส์",
                choices: [
                    { label: "S", value: "S", priceModifier: 0 },
                    { label: "M", value: "M", priceModifier: 0 },
                    { label: "L", value: "L", priceModifier: 0 },
                    { label: "XL", value: "XL", priceModifier: 30 },
                    { label: "XXL", value: "XXL", priceModifier: 60 },
                ],
            },
        ],
    },
    {
        id: "garment-cap",
        name: "Custom Cap / Visor",
        nameTH: "หมวกแก็ป / หมวกไวเซอร์",
        category: "garment",
        description: "Custom printed or embroidered caps and visors for events, sports teams, and corporate branding.",
        descriptionTH: "หมวกแก็ปและไวเซอร์พิมพ์หรือปักโลโก้ตามสั่ง เหมาะสำหรับอีเวนต์ กีฬา และองค์กร",
        basePrice: 180,
        unit: "ใบ",
        minOrder: 12,
        baseProductionDays: 7,
        images: ["/placeholder.jpg"],
        options: [
            {
                id: "type",
                name: "ประเภทหมวก",
                choices: [
                    { label: "หมวกแก็ป 5 ชิ้น", value: "cap5", priceModifier: 0 },
                    { label: "หมวกแก็ป 6 ชิ้น", value: "cap6", priceModifier: 20 },
                    { label: "หมวกไวเซอร์", value: "visor", priceModifier: -30 },
                ],
            },
            {
                id: "branding",
                name: "การตกแต่งโลโก้",
                choices: [
                    { label: "สกรีน", value: "screen", priceModifier: 0 },
                    { label: "ปัก (Embroidery)", value: "embroidery", priceModifier: 60 },
                ],
            },
        ],
    },
];

// Helper: filter by category
export const getProductsByCategory = (category: ProductCategory): Product[] =>
    products.filter((p) => p.category === category);

// Legacy compatibility export
export const MOckProducts = products;
