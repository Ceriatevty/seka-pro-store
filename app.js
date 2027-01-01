// SEKA affiliate catalog — Egypt first, Saudi Arabia next.
// Noon tracking parameters reused from the partner link previously shared for SEKA.
// Price snapshots observed on Noon Egypt on 30 Dec 2026; retailers may change them at any time.
const sourceProducts = [
  {
    id: "anker-powerport-iii-20w",
    name: "شاحن Anker PowerPort III 20W",
    brand: "Anker",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "4.5",
    description: "شاحن USB‑C سريع 20W بتصميم صغير. كابل الشحن غير مرفق.",
    price: "320.10",
    currency: "EGP",
    imageUrl: "https://f.nooncdn.com/p/pnsku/N52598919A/45/_/1751042862/9638be54-e09a-4007-93fd-19746ae1713b.jpg?width=1200",
    affiliateUrl: "https://www.noon.com/egypt-en/powerport-iii-20w-cube-usb-c-adapter-white/N53355498A/p/?o=f8d6a2e251646fab&utm_source=C1000094L&utm_medium=referral",
    status: "active"
  },
  {
    id: "hp-wireless-mouse-w10",
    name: "ماوس HP Wireless Mouse W10",
    brand: "HP",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "4.4",
    description: "ماوس لاسلكي عملي للاستخدام اليومي والعمل.",
    price: "119",
    currency: "EGP",
    imageUrl: "https://f.nooncdn.com/p/pzsku/ZD93E260909D3CA427CBEZ/45/_/1780306165/ea0835cd-bf0d-41e0-ae15-b9a7947fe4d8.jpg",
    affiliateUrl: "https://www.noon.com/egypt-en/wireless-computer-mouse-rechargeable-slim-silent-black/N70006744V/p/?utm_source=C1000094L&utm_medium=referral",
    status: "active"
  },
  {
    id: "oraimo-freepods-3c",
    name: "سماعة Oraimo FreePods 3C",
    brand: "Oraimo",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "4.3",
    description: "سماعة لاسلكية بمكالمات ENC وأربع ميكروفونات ومقاومة IPX5.",
    price: "969",
    currency: "EGP",
    imageUrl: "https://cdn-img.oraimo.com/KE/describe/OEB-E104DC/OEB-E104DC_FB___1.jpg",
    affiliateUrl: "https://www.noon.com/egypt-en/freepods-3c-enc-calling-noise-cancellation-powerful-bass-4-mics-long-playtime-true-wireless-earbuds-ipx5-water-resistant-via-app-black/N53419901A/p/?utm_source=C1000094L&utm_medium=referral",
    status: "active"
  },
  {
    id: "ugreen-20000mah-powerbank",
    name: "باور بانك UGREEN 20000mAh 20W",
    brand: "UGREEN",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "4.6",
    description: "سعة 20000mAh وشحن سريع 20W وثلاثة منافذ.",
    price: "1199",
    currency: "EGP",
    imageUrl: "https://down-id.img.susercontent.com/file/id-11134207-7r990-lydcld767zku0f",
    affiliateUrl: "https://www.noon.com/egypt-en/20000-0-mah-ugreen-20000mah-20w-two-way-fast-charging-power-bank-grey/N70133647V/p/?utm_source=C1000094L&utm_medium=referral",
    status: "active"
  },
  {
    id: "tplink-tapo-c200",
    name: "كاميرا مراقبة TP-Link Tapo C200",
    brand: "TP-Link",
    category: "home",
    categoryName: "البيت والأمان",
    retailer: "نون مصر",
    rating: "4.6",
    description: "كاميرا داخلية متحركة بدقة 1080p ورؤية ليلية وصوت ثنائي الاتجاه.",
    price: "1140",
    currency: "EGP",
    imageUrl: "https://down-vn.img.susercontent.com/file/vn-11134201-7r98o-lx2dan5wdot59b",
    affiliateUrl: "https://www.noon.com/egypt-en/product/N32851984A/p/?o=a97703b1c4fd2ffd&utm_source=C1000094L&utm_medium=referral",
    status: "active"
  }
  ,
  {
    id: "soundcore-r50i-earbuds",
    name: "سماعة Soundcore R50i اللاسلكية",
    brand: "Soundcore",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "جوميا مصر",
    rating: "4.1",
    description: "سماعة بلوتوث بصوت جهير قوي ووقت تشغيل يصل إلى 30 ساعة ومقاومة IPX5. السعر والتقييم من صفحة جوميا وقت المراجعة.",
    price: "855",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/73/6845431/1.jpg?3867=",
    affiliateUrl: "https://www.jumia.com.eg/soundcore-r50i-black-true-wireless-earbuds-with-10mm-drivers-big-bass-bluetooth-5.3-30h-playtime-ipx5-water-resistant-ai-clear-calls-2-mics-black-134548637.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "foldable-aluminium-laptop-stand",
    name: "حامل لابتوب ألومنيوم قابل للطي",
    brand: "Generic",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "3.9",
    description: "حامل قابل للطي بزاوية ضبط متعددة لرفع اللابتوب وتحسين وضعية الاستخدام.",
    price: "202.10",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-ar/aluminium-foldable-stand-notebook-support-laptop-base-macbook-pro-holder-adjustable-bracket-grey/N44646334A/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "huawei-band-10",
    name: "ساعة HUAWEI Band 10 الذكية",
    brand: "HUAWEI",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "نون مصر",
    rating: "4.7",
    description: "شاشة AMOLED، متابعة النوم، أكثر من 100 وضع رياضي وبطارية تدوم حتى أسبوعين حسب الاستخدام.",
    price: "1749",
    currency: "EGP",
    imageUrl: "https://cdn.mafrservices.com/pim-content/EGY/media/product/670066/1769424000/670066_main.jpg",
    affiliateUrl: "https://www.noon.com/egypt-ar/band-10-smartwatch-compatible-with-ios-android-emotional-wellbeing-assistant-fast-charging-and-robust-battery-life-comfortable-wearing-pro-level-sleep-analysis-durable-polymer-case-pink/N70151075V/p/?utm_source=C1000094L&utm_medium=referral",
    status: "active"
  },
  {
    id: "noon-360-makeup-organizer",
    name: "منظم مكياج دوّار 360 درجة",
    brand: "Generic",
    category: "beauty",
    categoryName: "جمال وعناية",
    retailer: "نون مصر",
    rating: "4.0",
    description: "منظم أكريليك شفاف متعدد الطبقات لترتيب مستحضرات التجميل والعناية.",
    price: "252.48",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-en/360-rotating-makeup-organizer-adjustable-cosmetic-storage-display-case-large-capacity-cosmetic-shelf-acrylic-clear/N52425126A/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "jumia-fresh-egk17000",
    name: "غلاية فريش زجاج 1.7 لتر EGK-17000",
    brand: "Fresh",
    category: "home",
    categoryName: "البيت والمطبخ",
    retailer: "جوميا مصر",
    rating: "4.2",
    description: "غلاية 2200 وات بسعة 1.7 لتر، فصل تلقائي وضمان سنة من المتجر.",
    price: "739",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/44/7023031/1.jpg",
    affiliateUrl: "https://www.jumia.com.eg/fresh-egk-17000-electric-glass-kettle-1.7-liter-transparent-and-black-2200watt-130320744.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-activ-sneaker",
    name: "حذاء Activ أبيض للاستخدام اليومي",
    brand: "Activ",
    category: "fashion",
    categoryName: "ملابس وإكسسوارات",
    retailer: "جوميا مصر",
    rating: "4.3",
    description: "سنيكرز أبيض بتصميم بسيط ومقاسات متعددة؛ راجع جدول المقاسات وتوفرها قبل الشراء.",
    price: "799",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/59/2619431/1.jpg",
    affiliateUrl: "https://www.jumia.com.eg/activ-white-perforated-lace-up-unisext-sneaker-134916295.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-maybelline-falsies",
    name: "ماسكارا Maybelline Falsies Lash Lift",
    brand: "Maybelline",
    category: "beauty",
    categoryName: "جمال وعناية",
    retailer: "جوميا مصر",
    rating: "4.4",
    description: "ماسكارا قابلة للغسل لإطلالة رموش أطول وأكثر كثافة؛ من المتجر الرسمي على جوميا.",
    price: "469",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/88/994032/1.jpg",
    affiliateUrl: "https://www.jumia.com.eg/maybelline-falsies-lash-lift-washable-mascara-dramatic-length-and-volume-23049988.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "pet-cat-water-fountain",
    name: "نافورة مياه أوتوماتيكية للقطط",
    brand: "Generic",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "نون مصر",
    rating: "4.1",
    description: "نافورة شرب بمضخة هادئة لتشجيع القطط على شرب المياه. راجع سعة المنتج وتوفر الفلاتر قبل الشراء.",
    price: "620",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-ar/transparent-cat-water-fountain-smart-automatic-drinking-dispenser-with-ultra-quiet-pump/Z7FAEC749EC8B2EBE75EFZ/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "pet-dog-training-pads-10",
    name: "فوط تدريب الجراء 10 قطع",
    brand: "Golden Arrows",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "نون مصر",
    rating: "3.9",
    description: "فوط تدريب بمقاس 60×90 سم؛ خيار عملي للتدريب المنزلي. راجع تقييمات البائع وسياسة الإرجاع.",
    price: "160.80",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-en/pet-training-pads-for-puppy-60-90-cm-10-pcs/ZBFD49844833529AD8194Z/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "pet-cat-litter-box",
    name: "صندوق فضلات قطط بحواف قابلة للإزالة",
    brand: "Golden Arrows",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "نون مصر",
    rating: "4.3",
    description: "صندوق فضلات للقطط بمقاس 40×32 سم وحواف قابلة للفك لتسهيل التنظيف.",
    price: "156",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-en/cats-litter-box-with-removable-sides-40x32-cm/ZBC5567860BED8499668DZ/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "pet-cat-harness-leash",
    name: "طقم حزام ومقود للمشي مع القطط",
    brand: "Golden Arrows",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "نون مصر",
    rating: "3.9",
    description: "حزام صدر مع مقود للمشي والخروج. اختَر المقاس المناسب وتأكد من إحكامه قبل الاستخدام.",
    price: "114",
    currency: "EGP",
    imageUrl: "",
    affiliateUrl: "https://www.noon.com/egypt-en/cats-lead-leash-harness-walking-chest-strap-48-grams/ZD5B9F437279844646C68Z/p/?utm_source=C1000094L&utm_medium=referral",
    status: "inactive"
  },
  {
    id: "amazon-soundcore-r60i-nc",
    name: "سماعة Soundcore R60i NC بعزل ضوضاء",
    brand: "Soundcore",
    category: "tech",
    categoryName: "إلكترونيات",
    retailer: "Amazon مصر",
    rating: "3.9",
    description: "سماعة لاسلكية بعزل ضوضاء تكيفي ووقت تشغيل يصل إلى 50 ساعة حسب الشركة.",
    price: "",
    currency: "EGP",
    imageUrl: "https://cdn.shopify.com/s/files/1/0656/6638/4032/files/D1202G11_D1202G21_D1202G51_D1202G31_Listing_Image_others_TD01_V1_74f798f3-88f9-43bd-8de9-9271a08fa824.png?v=1764670847",
    affiliateUrl: "https://www.amazon.eg/dp/B0GNSJBNQM",
    linkType: "direct",
    status: "inactive"
  }
  ,
  {
    id: "petsegypt-adjustable-harness-leash",
    name: "طقم حزام ومقود قابل للتعديل للكلاب والقطط",
    brand: "PetsEgypt",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "حزام مبطن قابل للتعديل مع مقود للمشي؛ المقاس المذكور مناسب تقريبًا لوزن 5–10 كجم.",
    price: "225",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/8995/web-image-product-product-14003-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/adjustable-pet-harness-leash-set-8995",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-doco-large-harness",
    name: "حزام Doco نايلون للكلاب – مقاس كبير",
    brand: "Doco",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "حزام نايلون قابل لضبط المقاس مع حلقتين للتثبيت؛ راجع قياس الصدر قبل الطلب.",
    price: "850",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/4100/web-image-product-product-4278-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/doco-nylon-harness-large-2-5-x-65-99cm-4100",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-cat-litter-tray",
    name: "صندوق فضلات قطط UE مقاس 47×39 سم",
    brand: "UE",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "صندوق فضلات بحواف مرتفعة نسبيًا؛ الألوان تُرسل عشوائيًا حسب صفحة المتجر.",
    price: "199",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/4564/web-image-product-product-9928-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/ue-cat-litter-box-4564",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-self-cleaning-brush",
    name: "فرشاة تمشيط ذاتية التنظيف للكلاب والقطط",
    brand: "UE",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "فرشاة عناية بالشعر بزر يساعد على إخراج الشعر المتجمع بعد التمشيط.",
    price: "95",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/5689/web-image-product-product-6903-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/ue-pet-brush-large-5689",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-cat-scratching-mat",
    name: "سجادة خدش للقطط مع كرة لعب معلقة",
    brand: "PetsEgypt",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "سطح من حبل قطني للخدش واللعب؛ يمكن استخدامها على الأرض أو تعليقها.",
    price: "225",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/8290/web-image-product-product-12793-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/cat-face-scratching-mat-with-hanging-toy-ball-2-in-1-wall-floor-scratch-pad-cotton-rope-cat-scratcher-bed-for-healthy-claws-8290",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-cat-track-toy",
    name: "لعبة قطط تفاعلية بثلاثة مستويات وكرات",
    brand: "PetsEgypt",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "لعبة دوارة بثلاث مسارات وكرات متحركة لتشجيع القط على المطاردة والنشاط.",
    price: "195",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/9438/web-image-product-product-15104-image_1920-w600.webp",
    affiliateUrl: "https://petsegypt.com/product/auto-c5653cdc69a049589fe4de419f1e5042",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-dog-rope-ball",
    name: "كرة مطاط للكلاب بحبل للشد والجلب",
    brand: "PetsEgypt",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "لعبة كرة مطاطية مع حبل للعب التفاعلي والجلب؛ افحص اللعبة دوريًا واستبدلها إذا تلفت.",
    price: "110",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/8660/web-image-product-image-4511-image_1920-w600.webp",
    affiliateUrl: "https://petsegypt.com/product/hard-rubber-dog-toy-ball-with-rope-32-cm-durable-bouncy-ball-for-dogs-chew-fetch-training-toy-for-dogs-6cm-1-pc-color-red-8660",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "petsegypt-kong-stuff-a-ball",
    name: "لعبة KONG Stuff-A-Ball للمضغ وحشو المكافآت",
    brand: "KONG",
    category: "pets",
    categoryName: "مستلزمات الحيوانات",
    retailer: "PetsEgypt",
    rating: "",
    description: "كرة مطاطية قابلة لحشو المكافآت لتشجيع اللعب والمضغ؛ اختر المقاس المناسب لحجم الكلب.",
    price: "700",
    currency: "EGP",
    imageUrl: "https://images.petsegypt.com/products/6066/web-image-product-product-7700-image_1920-w600.webp",
    affiliateUrl: "https://www.petsegypt.com/product/kong-stuff-a-ball-medium-red-6066",
    linkType: "direct",
    status: "inactive"
  }
  ,
  {
    id: "jumia-hoho-kettle-15l",
    name: "غلاية HOHO ستانلس ستيل 1.5 لتر",
    brand: "Hoho",
    category: "home",
    categoryName: "البيت والمطبخ",
    retailer: "جوميا مصر",
    rating: "4.1",
    description: "غلاية 1500 وات بسعة 1.5 لتر مع فصل تلقائي وحماية من الغليان الجاف؛ من المتجر الرسمي على جوميا.",
    price: "249",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/19/055141/1.jpg?8182=",
    affiliateUrl: "https://www.jumia.com.eg/hoho-stainless-steel-electric-kettle-1.5l-silver-14155091.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-maxplast-sports-bottle",
    name: "زجاجة مياه Max Plast رياضية 650 مل",
    brand: "Max Plast",
    category: "sports",
    categoryName: "رياضة ولياقة",
    retailer: "جوميا مصر",
    rating: "4.0",
    description: "زجاجة مياه محمولة للاستخدام اليومي والجيم والسفر؛ راجع اللون والتوفر لدى البائع.",
    price: "47.99",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/50/8302431/2.jpg?3910=",
    affiliateUrl: "https://www.jumia.com.eg/max-plast-carbon-water-bottle-650ml-bpa-free-sports-water-bottle-leakproof-portable-drinking-bottle-for-gym-travel-daily-use-134203805.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-doodzy-cat-litter-10l",
    name: "رمل قطط Doodzy متكتل برائحة بودرة الأطفال 10 لتر",
    brand: "Doodzy",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "جوميا مصر",
    rating: "4.8",
    description: "رمل بنتونيت متكتل 10 لتر؛ راجع نوع الرائحة ومدى ملاءمتها لقطتك قبل الشراء.",
    price: "159",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/02/1929431/1.jpg?5527=",
    affiliateUrl: "https://www.jumia.com.eg/doodzy-cat-food-cat-litter-baby-powder-smell-economic-10-liter-134929120.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-guardian-cat-food-1kg",
    name: "طعام قطط Guardian جاف 1 كجم",
    brand: "Guardian",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "جوميا مصر",
    rating: "5.0",
    description: "تركيبة بالدجاج مخصصة للقطط البالغة؛ اقرأ المكونات واحتياجات قطتك الغذائية قبل الاختيار.",
    price: "180",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/40/4900531/1.jpg?2208=",
    affiliateUrl: "https://www.jumia.com.eg/guardian-cats-dry-food-for-adults-1kg-135009404.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-white-pet-wipes-54",
    name: "مناديل White لتنظيف الحيوانات الأليفة 54 منديل",
    brand: "White",
    category: "pets",
    categoryName: "مستلزمات الكلاب والقطط",
    retailer: "جوميا مصر",
    rating: "4.6",
    description: "مناديل تنظيف للحيوانات الأليفة من متجر جوميا الرسمي؛ راقب المكونات إذا كان الحيوان لديه حساسية جلدية.",
    price: "83",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/36/840273/1.jpg?1497=",
    affiliateUrl: "https://www.jumia.com.eg/white-pets-wipes-54-wipes-37204863.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-innovation-car-holder",
    name: "حامل موبايل للسيارة Innovation CZ-3462",
    brand: "Innovation",
    category: "auto",
    categoryName: "إكسسوارات السيارات",
    retailer: "جوميا مصر",
    rating: "4.0",
    description: "حامل بقاعدة شفط وذراع قابل للتعديل ودوران 360 درجة؛ ثبّته في موضع لا يحجب الرؤية أو يؤثر على القيادة.",
    price: "225",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/94/9254531/1.jpg?0602=",
    affiliateUrl: "https://www.jumia.com.eg/innovation-cz-3462-car-phone-holder-with-strong-suction-cup-adjustable-arm-360-rotation-secure-anti-slip-grip-black-135452949.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-universal-mini-electronics-travel-case",
    name: "حافظة تنظيم إلكترونيات للسفر",
    brand: "Generic",
    category: "travel",
    categoryName: "السفر والتنظيم",
    retailer: "جوميا مصر",
    rating: "4.0",
    description: "حافظة صغيرة بطبقتين لتنظيم الكابلات والشواحن والباور بانك والملحقات؛ ظهر وقت المراجعة توفر وحدتين.",
    price: "173",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/46/4241431/1.jpg?1889=",
    affiliateUrl: "https://www.jumia.com.eg/generic-universal-mini-electronics-travel-case-lightweight-storage-pouch-for-cords-power-banks-batteries-and-accessories-134142464.html",
    linkType: "direct",
    status: "inactive"
  },
  {
    id: "jumia-silicone-bottle-cleaning-brush",
    name: "فرشاة سيليكون لتنظيف الزجاجات",
    brand: "Taha Offer",
    category: "home",
    categoryName: "البيت والمطبخ",
    retailer: "جوميا مصر",
    rating: "3.8",
    description: "فرشاة سيليكون طويلة لتنظيف الزجاجات وأدوات الشرب؛ راجع تقييمات المشترين قبل الاختيار.",
    price: "18.28",
    currency: "EGP",
    imageUrl: "https://eg.jumia.is/unsafe/fit-in/150x150/filters:fill(white)/product/50/4031031/1.jpg?5351=",
    affiliateUrl: "https://www.jumia.com.eg/generic-taha-offer-silicone-bottle-and-feeding-bottle-cleaning-brush-1-piece-130130405.html",
    linkType: "direct",
    status: "inactive"
  }

];

// Public catalog contract: keep exactly these 13 fields on every product.
// Noon affiliate links retain SEKA tracking; other retailers use their original
// product URL until a verified affiliate link is available.
const products = sourceProducts.map(p => {
  const original = new URL(p.affiliateUrl);
  original.search = "";
  original.hash = "";
  const isNoonTracked = original.hostname === "www.noon.com" &&
    original.pathname.startsWith("/egypt-") &&
    new URL(p.affiliateUrl).searchParams.get("utm_source") === "C1000094L";
  return {
    name: p.name,
    category: p.category,
    categoryName: p.categoryName,
    brand: p.brand || "غير محدد",
    retailer: p.retailer,
    description: p.description || "",
    price: Number.parseFloat(p.price) || 0,
    currency: p.currency || "EGP",
    rating: p.rating || "",
    imageUrl: p.imageUrl || "",
    originalUrl: original.href,
    affiliateUrl: isNoonTracked ? p.affiliateUrl : "",
    status: p.status === "active" && Boolean(original.href) ? "active" : "inactive"
  };
});
let activeFilter = "all";
let query = "";
let sortMode = "featured";
const grid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const money = (n, c = "EGP") => new Intl.NumberFormat("ar-EG", { style: "currency", currency: c, maximumFractionDigits: 2 }).format(n);
const categoryIcons = { tech: "⚡", home: "⌂", fashion: "✦", beauty: "✿", sports: "◉", auto: "◈", pets: "♡", travel: "✈" };
const safeUrl = value => {
  try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; }
  catch { return ""; }
};
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function renderProducts() {
  // Publish active products with a valid original retailer URL. Use the tracked
  // affiliate URL only when SEKA's Noon tracking source is present; otherwise link
  // directly to the original retailer and do not imply a commission is earned.
  const liveProducts = products.filter(p => p.status === "active" && safeUrl(p.originalUrl));
  const shown = liveProducts.filter(p =>
    (activeFilter === "all" || p.category === activeFilter) &&
    [p.name, p.categoryName, p.brand, p.retailer].join(" ").toLowerCase().includes(query.toLowerCase())
  );
  shown.sort((a, b) => {
    if (sortMode === "price-asc" || sortMode === "price-desc") {
      const pa = Number.parseFloat(a.price);
      const pb = Number.parseFloat(b.price);
      const aHasPrice = Number.isFinite(pa);
      const bHasPrice = Number.isFinite(pb);
      if (aHasPrice !== bHasPrice) return aHasPrice ? -1 : 1;
      if (!aHasPrice) return 0;
      return sortMode === "price-asc" ? pa - pb : pb - pa;
    }
    if (sortMode === "rating") return (Number(b.rating) || 0) - (Number(a.rating) || 0);
    return 0;
  });
  const resultCount = document.getElementById("resultCount");
  if (resultCount) resultCount.textContent = `عرض ${shown.length} من ${liveProducts.length} منتج`;

  grid.innerHTML = shown.map(p => {
    const imageUrl = safeUrl(p.imageUrl);
    const image = imageUrl
      ? `<img class="product-image" src="${imageUrl}" alt="${escapeHTML(p.name)}" loading="lazy">`
      : `<div class="product-visual product-photo-placeholder"><span class="symbol">${categoryIcons[p.category] || "✦"}</span><small>${escapeHTML(p.brand || "SEKA PICK")}</small></div>`;
    return `<article class="product-card">
      ${image}
      <div class="product-info"><span class="product-category">${escapeHTML(p.categoryName)} · ${p.affiliateUrl ? "رابط عمولة" : "رابط مباشر"}</span><h3>${escapeHTML(p.name)}</h3>
      <p class="product-description">${escapeHTML(p.description || "")}</p>
      <div class="product-meta"><span>${escapeHTML(p.retailer || "المتجر الأصلي")}</span>${p.rating ? `<span>★ ${escapeHTML(p.rating)}</span>` : ""}</div>
      <div class="product-bottom"><span class="price">${p.price ? `آخر سعر مرصود: ${escapeHTML(p.price)} ج.م` : "السعر والتوفر لدى المتجر"}</span></div>
      <a class="outbound-button" href="${safeUrl(p.affiliateUrl) || safeUrl(p.originalUrl)}" target="_blank" rel="${p.affiliateUrl ? "sponsored nofollow noopener" : "noopener"}">اشتري من ${escapeHTML(p.retailer || "المتجر الأصلي")} <span>↗</span></a>
    </div></article>`;
  }).join("");

  emptyState.hidden = shown.length > 0;
  if (!shown.length) emptyState.textContent = "ملقيناش منتجات مطابقة لبحثك. جرّب كلمة تانية أو اختار قسم مختلف.";
}

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", e => { query = e.target.value.trim(); renderProducts(); });
document.getElementById("sortProducts").addEventListener("change", e => { sortMode = e.target.value; renderProducts(); });
document.getElementById("searchFocus").addEventListener("click", () => {
  document.getElementById("searchInput").focus();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
