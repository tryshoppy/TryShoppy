// ============================================
//   TRY SHOPPY — ملف الحسابات المشترك
//   المعادلة وجداول الأسعار كلها هنا بس
//   ✏️ عايز تغيّر أي سعر أو فئة أو نسبة؟ غيّرها هنا فقط
//      وهتتطبق تلقائيًا على كل حاسبات الموقع
//      (calculator.html, calculatorOP.html, وأي ملف جديد يستخدم الملف ده)
// ============================================

// ════════════════════════════════════════════════════════════
//   💵 سعر الدولار المستخدم في التسعير — ✏️ ده الرقم الوحيد اللي بتغيّره
// ════════════════════════════════════════════════════════════
//   ده **تكلفة الدولار الفعلية عليك**: سعر السوق + عمولة تدبير العملة في
//   البنك (3%). مثال: السوق 52.80 ← 52.80 × 1.03 = 54.39.
//   لما يجيلك إيميل "سعر الدولار اتغيّر" (Orders_Code.gs ← checkUsdRate)،
//   هيقولك الرقم المقترح للخطوة الجاية — غيّر الرقم ده بس وارفع الملف،
//   وكل الحاسبات بتتعدل لوحدها.
//   • بيأثر على جزء سعر المنتج نفسه (الدولار) بس — مصاريف الفئة والتوصيل
//     والشحن بالكيلو مابتتغيرش.
//   • 50.25 = الأسعار هي نفسها بالظبط زي ما كانت قبل الإضافة دي.
//   ⚠️ السيرفر بيقرا الرقم ده من الملف ده على الموقع — سيب السطر بنفس الشكل
//      (const TRYSHOPPY_USD_RATE = رقم;) عشان التنبيه يفضل شغال.
const TRYSHOPPY_USD_RATE = 58.50;

// ❌ متغيّرش ده — ده سعر الدولار اللي جداول ومعاملات الأسعار تحت اتظبطت عليه
// (شوف "آخر مراجعة تسعير" تحت). المعادلة بتحسب الفرق بين الاتنين.
const TRYSHOPPY_USD_RATE_BASE = 50.25;

/** نسبة سعر الدولار المستخدم للسعر اللي الجداول اتظبطت عليه (1 = من غير تغيير).
 *  🛡️ لو الرقم اتكتب غلط (مش رقم، أو أقل من نص أو أكتر من ضعف 50.25)، بنرجع 1
 *  والأسعار بتفضل زي ما هي — عشان غلطة كتابة ماتبوظش أسعار الموقع كله. */
function tryShoppyUsdFactor() {
  const r = parseFloat(TRYSHOPPY_USD_RATE);
  const f = r / TRYSHOPPY_USD_RATE_BASE;
  if (!isFinite(f) || f < 0.5 || f > 2) {
    console.warn("⚠️ TRY SHOPPY: TRYSHOPPY_USD_RATE (" + TRYSHOPPY_USD_RATE + ") غير صالح — استخدمنا " + TRYSHOPPY_USD_RATE_BASE + " لحماية الأسعار.");
    return 1;
  }
  return f;
}

// جدول: تكلفة أساسية لكل فئة (بالجنيه المصري)
// ⚠️ ده جدول التكلفة الحقيقية — لو عايز تزوّد/تقلل سعر فئة معينة
// بنسبة مئوية (زي "قلّل Supplements 20%")، **متعدلش الأرقام هنا**.
// روح لجدول TRYSHOPPY_CATEGORY_ADJUSTMENT تحت (فيه شرح تفصيلي) —
// ده الجدول المخصص للنسب، وده الوحيد اللي بيأثر على السعر النهائي
// كامل مش على جزء من التكلفة بس.
// 🏷️ فئات الحاسبة — مراجعة 2 ديسمبر 2026 (مبنية على 885 طلب فعلي):
//   • اتدمجت الفئات اللي محدش كان بيستخدمها: نظارات الشمس مع الساعات،
//     الشامبو بقى "عناية بالشعر والجسم" (ومعاه البرفانات)، والشنط 3 بقوا 2
//   • اتضافت: ألعاب وأطفال، منزل ومطبخ، و"Other" (السعر مبدئي والفريق يأكده)
//     — عشان Accessories ترجع للإكسسوارات الخفيفة بس وماتبقاش "أي حاجة"
//   • اتصلحت أسماء: Stationary → Stationery & Books، Jacket or BALTO →
//     Jackets & Coats، CarParts → Car Parts
//   ⚠️ الأسماء القديمة لسه شغالة (TRYSHOPPY_CATEGORY_ALIASES تحت) عشان
//      الطلبات القديمة في الشيت، وسلال العملاء المحفوظة، والأدوات اللي
//      بتبعت الاسم القديم — بتتحول تلقائيًا للفئة الجديدة.
//   ✏️ عايز تضيف فئة؟ ضيفها في الـ 3 جداول هنا (BASE / WEIGHT_RATES /
//      ADJUSTMENT) + القوايم في calculator.html و calculatorOP.html و
//      DirectOrder.html و TS_CATEGORIES في assets/app.js + ترجمتها في i18n.js
const TRYSHOPPY_CATEGORY_BASE = {
  "Clothes (Regular)": 100, "Jackets & Coats": 350, "Shoes (Regular)": 450, "Shoes (Boot)": 500,
  "Handbag (women)": 150, "Backpack / Laptop / Large bag": 400, "Watches & Sunglasses": 150,
  "Accessories": 200, "Electronics": 400, "Vitamin or Supplements": 370, "Cosmetics": 300,
  "Hair & Body Care": 300, "Food": 200, "Toys & Baby": 200, "Home & Kitchen": 200,
  "Car Parts": 400, "Stationery & Books": 200, "Other": 400
};

// جدول: سعر الجرام لكل فئة (يستخدم لو الوزن أعلى من 300 جرام)
const TRYSHOPPY_WEIGHT_RATES = {
  "Clothes (Regular)": 30, "Jackets & Coats": 30, "Shoes (Regular)": 35, "Shoes (Boot)": 35,
  "Handbag (women)": 35, "Backpack / Laptop / Large bag": 35, "Watches & Sunglasses": 30,
  "Accessories": 40, "Electronics": 80, "Vitamin or Supplements": 110, "Cosmetics": 80,
  "Hair & Body Care": 110, "Food": 35, "Toys & Baby": 40, "Home & Kitchen": 40,
  "Car Parts": 50, "Stationery & Books": 35, "Other": 50
};

// 🔁 الأسماء القديمة ← الفئة الجديدة (مراجعة 2 ديسمبر 2026). أي اسم هنا
// بيتحسب بأسعار الفئة الجديدة. "Toys" و "Books" و "Back bag" اتكتبوا بالإيد
// في الشيت قبل كده (ماكانوش في القايمة).
const TRYSHOPPY_CATEGORY_ALIASES = {
  "Jacket or BALTO": "Jackets & Coats",
  "Small Size Hand bag (women)": "Handbag (women)",
  "Back bag (or Lap bag)": "Backpack / Laptop / Large bag",
  "Large Size Hand bag (women)": "Backpack / Laptop / Large bag",
  "Back bag": "Backpack / Laptop / Large bag",
  "Watches": "Watches & Sunglasses",
  "Sunglasses": "Watches & Sunglasses",
  "Shampoo or Conditioner": "Hair & Body Care",
  "CarParts": "Car Parts",
  "Stationary": "Stationery & Books",
  "Books": "Stationery & Books",
  "Toys": "Toys & Baby"
};

/** بيرجّع اسم الفئة الحالي: لو الاسم قديم بيحوّله للجديد، ولو جديد بيرجّعه زي ما هو.
 *  (المسافات الزيادة في الأول والآخر بتتشال — الشيت فيه قيم زي "Food ") */
function tryShoppyNormalizeCategory(category) {
  const c = String(category == null ? "" : category).trim();
  return Object.prototype.hasOwnProperty.call(TRYSHOPPY_CATEGORY_ALIASES, c) ? TRYSHOPPY_CATEGORY_ALIASES[c] : c;
}

// ============================================
//   🎛️ معاملات التعديل على السعر النهائي (اضرب بس، متلمسش الحسبة)
//   ============================================
//   المعامل بيتضرب في **السعر النهائي بعد كل الحسبة** — يعني لو
//   عايز تزوّد كل الأسعار الطالعة من الحاسبة بنسبة 10%، غيّر الرقم
//   لـ 1.1. عايز تقلل 5%؟ حطه 0.95. الرقم الافتراضي اللي مبيغيرش
//   في حاجة خالص هو 1 (يعني بلاش تعديل).
//
//   بيتطبق معامّلين مع بعض على كل عملية حساب:
//     1) TRYSHOPPY_GLOBAL_ADJUSTMENT   → بيأثر على **كل الفئات** مرة واحدة
//     2) TRYSHOPPY_CATEGORY_ADJUSTMENT → معامل إضافي **خاص بكل فئة لوحدها**
//   الاتنين بيتضربوا في بعض (السعر النهائي × المعامل العام ×
//   معامل الفئة)، يعني تقدر تزوّد سعر فئة "Electronics" بس بـ 15%
//   (category=1.15) وفي نفس الوقت تزوّد كل الموقع كله 5% كمان
//   (global=1.05) — هيتطبقوا سوا من غير ما يتعارضوا.
// ============================================

// 1) المعامل العام — بيأثر على كل فئة من غير استثناء
const TRYSHOPPY_GLOBAL_ADJUSTMENT = 1;

// ⚖️ حد أدنى للسعر حسب الوزن (مراجعة 19 أكتوبر 2026)
//   السعر ميقلش عن: السعر الأساسي + (سعر كيلو) × كل كيلو فوق الوزن المشمول.
//   مثال: ملابس $26 وزنها 1 كجم → كانت 2,450 (خسارة) → بقت 3,400 (مع معامل الملابس 1.00).
//   • المنتجات اللي وزنها ≤ الوزن المشمول (نص كيلو) مابتتأثرش خالص.
//   • الفئات اللي سعر الكيلو فيها عالي أصلاً (مكملات/تجميل/شامبو) مابتتأثرش عمليًا.
//   • الرقم بيتضرب في معامل الفئة زي باقي السعر.
//   ✏️ لو تكلفة الشحن للكيلو اتغيرت، عدّل TRYSHOPPY_HEAVY_PER_KG
//      (خليه أعلى من تكلفة الكيلو بحوالي 200–250 ج عشان الجمارك والهامش).
const TRYSHOPPY_HEAVY_INCLUDED_GRAMS = 500;  // الوزن المشمول في السعر الأساسي
const TRYSHOPPY_HEAVY_PER_KG = 1500;         // جنيه لكل كيلو فوق الوزن المشمول

// 2) معامل كل فئة لوحدها — لازم تفضل نفس أسماء الفئات بالظبط
//    زي TRYSHOPPY_CATEGORY_BASE فوق (لو فئة مش موجودة هنا أو
//    القيمة undefined، بتاخد 1 تلقائيًا يعني من غير أي تعديل)
// ✅ ده الجدول الصح لو عايز تزوّد/تقلل سعر فئة بنسبة مئوية —
// غيّر الرقم هنا بس (زي 0.8 = تقليل 20%، 1.2 = زيادة 20%).
// ❌ متلمسش أرقام TRYSHOPPY_CATEGORY_BASE فوق عشان كده — دي
// التكلفة الأساسية الحقيقية، مش معامل ضرب.
const TRYSHOPPY_CATEGORY_ADJUSTMENT = {
  // ═══════════════════════════════════════════════════════════
  //  آخر مراجعة تسعير — مبنية على تكلفة فعلية مؤكدة:
  //    شحن دولي 1150 ج/كجم (شامل أثر الوزن الحجمي كمتوسط)
  //    جمارك 10% + توصيل داخلي 80 ج + تشغيل 80 ج
  //    الدولار 50.25 ج
  //  هامش المحفظة المتوقع بعد الخصومات دي: ~20%
  //  ⚠️ لو تكلفة الشحن ارتفعت عن 1150 بشكل ملحوظ، راجع الجدول ده
  //     فورًا — الفئات التقيلة (أطعمة/قطع غيار/ملابس) هامشها ضيق
  //     وحساس جدًا لأي زيادة في سعر الكيلو.
  //
  //  🔄 مراجعة 19 أكتوبر 2026 (شحن 1280 ج/كجم، الدولار الفعلي ~54.4):
  //    • اتضافت قاعدة "حد أدنى للوزن" (TRYSHOPPY_HEAVY_* تحت) — بتحمي
  //      المنتجات التقيلة الرخيصة اللي كان الوزن الزيادة فيها بيتشحن ببلاش
  //    • الملابس: المعامل اترفع من 0.92 لـ 1.00
  //    هامش الحاسبة المتوقع على المحفظة بعد التعديل: ~26–28%
  // ═══════════════════════════════════════════════════════════

  //  🔄 مراجعة 2 ديسمبر 2026 (تنظيم الفئات):
  //    • الأكل وقطع الغيار: من 0.94 و 0.95 لـ 1.00 (هامشهم كان ~6–7% بس)
  //    • الفئات المدموجة أخدت أرقام الفئة اللي عليها طلبات فعلًا
  //      (الساعات، شنطة اليد الصغيرة، شنطة الظهر، الشامبو)
  //    • الفئات الجديدة (ألعاب/منزل/Other) من غير خصم (1.00) لحد ما تبان أرقامها

  // ── فئات كثيفة (وزنها خفيف وقيمتها عالية) = هامش سمين ──
  "Hair & Body Care": 0.90,             // -10%  (~44%) — كانت Shampoo or Conditioner
  "Cosmetics": 0.90,                    // -10%  (~29%)
  "Vitamin or Supplements": 0.96,       // -4%   (~37%) طلب قوي فمش محتاج خصم أكبر
  "Accessories": 0.96,                  // -4%   (~28%)
  "Watches & Sunglasses": 0.97,         // -3%   (~22%) — كانت Watches (Sunglasses كانت 0.92 ومفيش عليها طلبات)
  "Electronics": 0.95,                  // -5%   (~23%)

  // ── فئات تقيلة/ضخمة = هامش أضيق، الخصم هنا بحد أقصى 8% ──
  "Stationery & Books": 0.92,           // -8%   (~19%) — كانت Stationary
  "Shoes (Regular)": 0.92,              // -8%   (~19%)
  "Backpack / Laptop / Large bag": 0.92,// -8%   (~19%) — كانت Back bag + Large hand bag
  "Handbag (women)": 0.92,              // -8%   (~16%) — كانت Small Size Hand bag
  "Jackets & Coats": 0.92,              // -8%   (~12%) ⚠️ هامش ضيق — كانت Jacket or BALTO
  "Clothes (Regular)": 1.00,            // 0%    (~15%) — مراجعة 19 أكتوبر 2026: اتشال الخصم (كان 0.92 وهامشه ~5–9% على شحن 1280)
  "Shoes (Boot)": 0.92,                 // -8%   (~12%) ⚠️ هامش ضيق
  "Car Parts": 1.00,                    // 0%    — مراجعة 2 ديسمبر 2026 (كانت 0.95 وهامشها ~7%)
  "Food": 1.15,                         // +15%  — مراجعة 17 ديسمبر 2026 (هيثم): كان 1.00 وهامشه 9–17% على أكل نص كيلو–كيلو؛ دلوقتي ~23–37%

  // ── فئات جديدة (2 ديسمبر 2026) — من غير خصم ──
  "Toys & Baby": 1.00,                  // غالبًا ضخمة (وزن حجمي) — زي أغطية عربيات الأطفال
  "Home & Kitchen": 1.00,               // أدوات منزل ومطبخ وعدد
  "Other": 1.00                         // أي حاجة مش في القايمة — السعر مبدئي والفريق بيأكده
};

// 🫙 (17 ديسمبر 2026 — هيثم) وزن العبوة للأكل: السوائل والإزاز كانت بتتسجل
//   بوزن المحتوى بس، فالسعر كان بيطلع أقل من التكلفة. الحاسبة بتزوّد الوزن لوحدها:
//   • إزاز / برطمان: وزن المحتوى × 1.60 + كرتونة 100 جم (هيثم 17/12: الإزاز تقيل، برطمان 340 جم وزنه لوحده ~200–250 جم)
//   • سائل في بلاستيك: وزن المحتوى + 25 جم لكل عبوة + كرتونة 100 جم
//   • عادي: زي ما هو
//   ✏️ لو عايز تغيّر الأرقام، عدّلها هنا بس.
const TRYSHOPPY_FOOD_PACK = { glassFactor: 1.60, plasticPerUnit: 25, boxGrams: 100 };
function tryShoppyFoodPackWeight(contentGrams, pack, units) {
  const g = parseFloat(contentGrams) || 0;
  const n = Math.max(1, parseInt(units) || 1);
  if (!(g > 0)) return g;
  if (pack === "glass") return Math.round(g * TRYSHOPPY_FOOD_PACK.glassFactor + TRYSHOPPY_FOOD_PACK.boxGrams);
  if (pack === "plastic") return Math.round(g + TRYSHOPPY_FOOD_PACK.plasticPerUnit * n + TRYSHOPPY_FOOD_PACK.boxGrams);
  return g;
}

// 🛡️ حماية من غلطة كتابة بسيطة (رقم فيه حرف بالغلط، فاصلة زيادة،
// خانة اتمسحت بالغلط...) — من غيرها أي قيمة مش رقمية هتتحول
// لـ NaN، وده هيوقّف كل أسعار الموقع فورًا من غير أي رسالة خطأ
// واضحة (كل حاسبة هتعرض "EGP NaN" للعميل). الدالة دي بترجع 1
// (يعني بلاش تعديل) تلقائيًا لو القيمة مش رقم صالح وموجب.
function tryShoppySafeAdjustment_(value, label) {
  const num = parseFloat(value);
  if (!isFinite(num) || num <= 0) {
    console.warn("⚠️ TRY SHOPPY: قيمة معامل غير صالحة في " + label + " (" + value + ") — استخدمنا 1 بدلها لحماية الأسعار من التوقف.");
    return 1;
  }
  return num;
}

// جدول: نطاقات وزن الجميز (Gummies) حسب عدد الحبات
const TRYSHOPPY_GUMMIES_RANGES = [
  { min: 1,   max: 70,  weight: 1   },
  { min: 71,  max: 150, weight: 301 },
  { min: 151, max: 250, weight: 450 },
  { min: 251, max: 350, weight: 570 },
  { min: 351, max: 500, weight: 750 },
  { min: 501, max: 700, weight: 950 }
];

// جدول: نطاقات وزن الكبسولات (Capsules) حسب عدد الحبات
const TRYSHOPPY_CAPSULES_RANGES = [
  { min: 1,   max: 120, weight: 1   },
  { min: 121, max: 180, weight: 301 },
  { min: 181, max: 280, weight: 450 },
  { min: 281, max: 400, weight: 600 },
  { min: 401, max: 700, weight: 800 }
];

/**
 * يرجّع جدول النطاقات المناسب حسب نوع المنتج
 * @param {"capsules"|"gummies"} type
 * @returns {Array<{min:number,max:number,weight:number}>}
 */
function tryShoppyGetSupplementRanges(type) {
  return type === "gummies" ? TRYSHOPPY_GUMMIES_RANGES : TRYSHOPPY_CAPSULES_RANGES;
}

/**
 * تقريب السعر لأقرب 50 أو 100 (الأقرب للسعر الأصلي)
 * @param {number} price
 * @returns {number}
 */
function tryShoppyRoundSmart(price) {
  const round50 = Math.round(price / 50) * 50;
  const round100 = Math.round(price / 100) * 100;
  return Math.abs(price - round50) < Math.abs(price - round100) ? round50 : round100;
}

/**
 * المعادلة الأساسية لحساب تكلفة الشحن + الجمارك — دي القلب اللي كل الحاسبات بتنده عليه
 *
 * @param {Object} p
 * @param {number} p.usd        - سعر المنتج بالدولار (سعر الوحدة، قبل ضرب الكمية)
 * @param {string} p.category   - الفئة (مفاتيح TRYSHOPPY_CATEGORY_BASE، أو اسم قديم من TRYSHOPPY_CATEGORY_ALIASES)
 * @param {number} p.weightGrams- الوزن المستخدم في الحساب بالجرام (فعلي أو حجمي، الأكبر منهم)
 * @param {number} [p.quantity=1] - الكمية (لو الحاسبة معندهاش حقل كمية، سيبها فاضية وهتاخد 1)
 * @returns {{ finalPrice:number, basicPrice:number, weightPrice:number }}
 */
function tryShoppyCalculatePrice({ usd, category, weightGrams, quantity = 1 }) {
  // 🔁 اسم فئة قديم (طلب قديم / سلة محفوظة) ← الفئة الجديدة بتاعته
  category = tryShoppyNormalizeCategory(category);
  // 🛡️ تأكيد الفئة قبل الحساب (13 Nov 2026): اسم فئة مش موجود في الجدول
  // بالحرف (مثلاً "Shoes" بدل "Shoes (Regular)") كان بيتحسب من غير تكلفة
  // الفئة ولا سعر وزنها، فيطلع سعر أقل من الصح من غير أي تحذير. دلوقتي
  // مفيش سعر بيطلع خالص (finalPrice = 0 + error) عشان الغلط يبان بدل ما
  // يتباع بخسارة. حاسبة الموقع بتختار من قايمة فمش بتتأثر — ده لأي نداء
  // تاني (أدوات داخلية، سكريبتات، طلبات قديمة بفئة مكتوبة غلط).
  // الأسعار للفئات الصحيحة ما اتغيرتش.
  if (!Object.prototype.hasOwnProperty.call(TRYSHOPPY_CATEGORY_BASE, category)) {
    if (typeof console !== "undefined" && console.error) {
      console.error("tryShoppyCalculatePrice: unknown category \"" + category + "\" — no price calculated. Valid: " + Object.keys(TRYSHOPPY_CATEGORY_BASE).join(" | "));
    }
    return { finalPrice: 0, basicPrice: 0, weightPrice: 0, error: "unknown_category", category: category };
  }

  let base = 0, extra = 0, mult = 1;

  if (usd <= 31.99) { mult = 2.80; base = usd * 27.5; extra = 50; }
  else if (usd <= 71.99) { mult = 2.90; base = usd * 26; extra = 80; }
  else if (usd <= 180.99) { mult = 3.00; base = usd * 24; extra = 80; }
  else { mult = 3.10; base = usd * 24; extra = 80; }

  // 💵 فرق سعر الدولار عن 50.25 — على جزء سعر المنتج بس (الشرائح فوق بتتحدد
  // بسعر المنتج بالدولار نفسه، فمابتتأثرش)
  base *= tryShoppyUsdFactor();

  const catBase = TRYSHOPPY_CATEGORY_BASE[category] || 0;
  const weightRate = TRYSHOPPY_WEIGHT_RATES[category] || 0;
  // لو الفئة مش موجودة في جدول المعاملات أو قيمتها undefined، بتاخد
  // 1 تلقائيًا (يعني من غير أي تعديل) — نفس منطق catBase/weightRate فوق
  const rawCategoryAdj = TRYSHOPPY_CATEGORY_ADJUSTMENT[category] !== undefined ? TRYSHOPPY_CATEGORY_ADJUSTMENT[category] : 1;
  const categoryAdj = tryShoppySafeAdjustment_(rawCategoryAdj, "TRYSHOPPY_CATEGORY_ADJUSTMENT[\"" + category + "\"]");
  const globalAdj = tryShoppySafeAdjustment_(TRYSHOPPY_GLOBAL_ADJUSTMENT, "TRYSHOPPY_GLOBAL_ADJUSTMENT");
  const totalAdj = globalAdj * categoryAdj;

  const basicPrice = (base + catBase + extra) * mult;
  let weightPrice = basicPrice;

  if (weightGrams > 300) {
    weightPrice = base + catBase + extra + (weightGrams / 1000 * weightRate * 55);
  }

  // ⚖️ حد أدنى حسب الوزن: السعر الأساسي + سعر كيلو لكل كيلو فوق الوزن المشمول
  const heavyIncluded = parseFloat(TRYSHOPPY_HEAVY_INCLUDED_GRAMS);
  const heavyPerKg = parseFloat(TRYSHOPPY_HEAVY_PER_KG);
  if (isFinite(heavyIncluded) && isFinite(heavyPerKg) && heavyPerKg > 0 && weightGrams > heavyIncluded) {
    const heavyPrice = basicPrice + ((weightGrams - heavyIncluded) / 1000 * heavyPerKg);
    if (heavyPrice > weightPrice) weightPrice = heavyPrice;
  }

  // 🎛️ المعاملين بيتطبقوا هنا بس — على أعلى سعر بين الحسبتين (basic
  // vs weight) وبعد ضرب الكمية، قبل التقريب مباشرة. القيم المرجّعة
  // تحت (basicPrice/weightPrice) بترجع بعد التعديل كمان عشان أي
  // مكان تاني في الموقع بيعرض تفاصيل الحساب يبقى متطابق مع السعر
  // النهائي الظاهر للعميل، مش قيم قديمة قبل التعديل.
  const adjustedBasic = basicPrice * totalAdj;
  const adjustedWeight = weightPrice * totalAdj;
  const finalPrice = tryShoppyRoundSmart(Math.max(adjustedBasic, adjustedWeight) * quantity);

  return { finalPrice, basicPrice: adjustedBasic, weightPrice: adjustedWeight };
}

// ════════════════════════════════════════════════════════════
//   📦 العبوات (لينك واحد فيه أكتر من قطعة) — هيثم 24 ديسمبر 2026
//   الوزن والأبعاد هما الفيصل، مش عدد القطع. السعر والوزن بتوع العبوة كلها:
//   • لحد 150 جم (الأكبر من الفعلي والحجمي) ← قطعة واحدة من غير زيادة
//   • أكتر من 150 جم ← بنقسم على 2 على الأقل، وقسمة لكل 300 جم
//     (بحد أقصى عدد القطع الفعلي) — كل قسم بيتحسب لوحده ونجمع
//   • السعر مايقلش أبدًا عن سعر العبوة كقطعة واحدة
//   ❓ لو الوزن مش معروف خالص (أداة الفريق بس) ← القاعدة القديمة:
//     2 أو 3 قطع = نقسم على العدد، 4 قطع أو أكتر (Set) = +20$ على السعر
//   ✏️ عايز تغيّر الحدود؟ عدّل الأرقام هنا بس.
// ════════════════════════════════════════════════════════════
const TRYSHOPPY_PACK = { oneItemMaxGrams: 150, gramsPerPart: 300, minParts: 2, oldRuleSplitMax: 3, oldRuleSetUsd: 20 };

/** العبوة بتتقسم على كام قسم؟ (1 = من غير قسمة) */
function tryShoppyPackParts(weightGrams, pieces) {
  const n = Math.max(1, Math.floor(parseFloat(pieces)) || 1), g = parseFloat(weightGrams) || 0;
  if (n === 1 || g <= TRYSHOPPY_PACK.oneItemMaxGrams) return 1;
  return Math.min(n, Math.max(TRYSHOPPY_PACK.minParts, Math.ceil(g / TRYSHOPPY_PACK.gramsPerPart)));
}

/**
 * سعر عبوة: usd و weightGrams للعبوة كلها، pieces = عدد القطع جواها، quantity = عدد العبوات.
 * pieces = 1 بيرجّع نفس tryShoppyCalculatePrice بالظبط.
 * @returns {{ finalPrice:number, parts:number, rule:"single"|"weight"|"old_split"|"old_set" }}
 */
function tryShoppyCalculatePack({ usd, category, weightGrams, pieces = 1, quantity = 1 }) {
  const n = Math.max(1, Math.floor(parseFloat(pieces)) || 1), g = parseFloat(weightGrams) || 0;
  const whole = tryShoppyCalculatePrice({ usd, category, weightGrams: g, quantity });
  if (n === 1 || whole.error) return Object.assign({}, whole, { parts: 1, rule: "single" });
  if (!(g > 0) && n > TRYSHOPPY_PACK.oldRuleSplitMax) {
    const set = tryShoppyCalculatePrice({ usd: usd + TRYSHOPPY_PACK.oldRuleSetUsd, category, weightGrams: 0, quantity });
    return Object.assign({}, set, { parts: 1, rule: "old_set" });
  }
  const parts = g > 0 ? tryShoppyPackParts(g, n) : n;
  const split = tryShoppyCalculatePrice({ usd: usd / parts, category, weightGrams: g / parts, quantity: quantity * parts });
  const rule = g > 0 ? "weight" : "old_split";
  return split.finalPrice > whole.finalPrice
    ? Object.assign({}, split, { parts, rule })
    : Object.assign({}, whole, { parts: 1, rule });
}

// ملاحظة: الملف ده متحمّل بـ <script src="function_calc.js"></script> عادي
// (بدون type="module")، فكل الدوال والجداول فوق متاحة global لأي حاسبة بتحمّله.
