// All editable content for the TOP-TC Enterprise site lives in this file.
// Change products, photos, reviews, FAQs and bundles here — no need to touch the markup.
// Photos are Pexels ids; the URL is built by px() in ui.js.

const APPAREL = ["S", "M", "L", "XL", "XXL"];
const ONE = ["One size"];

export const products = [
  {
    id: "apex-snapback", name: "Apex Snapback", category: "caps", price: 9500, img: 18162935,
    rating: 4.9, reviews: 1284, badge: "best",
    colors: [{ name: "Jet Black", hex: "#111114" }, { name: "Graphite", hex: "#44444c" }, { name: "Bone", hex: "#e9e3d6" }],
    sizes: ONE,
    blurb: "Our signature structured snapback with a flat brim, 6-panel crown and a snap closure that fits heads from 54–62 cm.",
    details: ["Structured 6-panel crown", "Embroidered logo", "Moisture-wicking sweatband", "Adjustable snap closure"],
  },
  {
    id: "oversized-fleece-hoodie", name: "Oversized Fleece Hoodie", category: "tops", price: 24500, img: 9775765,
    rating: 4.9, reviews: 962, badge: "best",
    colors: [{ name: "Chalk", hex: "#f1ede4" }, { name: "Cocoa", hex: "#6b4f3f" }, { name: "Onyx", hex: "#16161a" }],
    sizes: APPAREL,
    blurb: "420gsm brushed-back fleece with a dropped shoulder, double-lined hood and a relaxed boxy cut that layers over anything.",
    details: ["420gsm brushed fleece", "Double-lined hood", "Pre-washed & pre-shrunk", "Kangaroo pocket"],
  },
  {
    id: "terra-dad-cap", name: "Terra Dad Cap", category: "caps", price: 8500, img: 16470648,
    rating: 4.8, reviews: 741, badge: "new",
    colors: [{ name: "Terra", hex: "#e2662b" }, { name: "Sand", hex: "#d9c9a8" }, { name: "Black", hex: "#111114" }],
    sizes: ONE,
    blurb: "A washed cotton-twill dad cap with a curved brim and a soft unstructured crown. Broken in from day one.",
    details: ["Washed cotton twill", "Curved brim", "Brass slide buckle", "Unstructured crown"],
  },
  {
    id: "ranch-denim-jacket", name: "Ranch Denim Jacket", category: "denim", price: 32000, img: 31988321,
    rating: 4.8, reviews: 538, badge: "trending",
    colors: [{ name: "Mid Wash", hex: "#4f6d95" }, { name: "Raw Indigo", hex: "#25314a" }],
    sizes: APPAREL,
    blurb: "Rigid 12oz denim with a boxy cut, copper hardware and a collar that softens with every wear.",
    details: ["12oz rigid denim", "Copper hardware", "Boxy relaxed fit", "Chest + hand pockets"],
  },
  {
    id: "indigo-denim-cap", name: "Indigo Denim Cap", category: "caps", price: 10500, img: 7470856,
    rating: 4.7, reviews: 402,
    colors: [{ name: "Indigo", hex: "#2f4a7a" }, { name: "Faded Blue", hex: "#7f9cc4" }],
    sizes: ONE,
    blurb: "Washed denim, stitched brim and a vintage curve. The cap that goes with literally everything in your wardrobe.",
    details: ["Washed denim shell", "Stitched brim", "Metal adjuster", "Cotton-lined interior"],
  },
  {
    id: "heavyweight-essential-tee", name: "Heavyweight Essential Tee", category: "tops", price: 12500, img: 17858295, img2: 17858292,
    rating: 4.9, reviews: 2106, badge: "best",
    colors: [{ name: "Chalk", hex: "#f5f2ea" }, { name: "Black", hex: "#111114" }, { name: "Olive", hex: "#5b6140" }, { name: "Clay", hex: "#b9775a" }],
    sizes: APPAREL,
    blurb: "240gsm combed cotton with a clean collar rib, a structured drape and a length that actually stays tucked.",
    details: ["240gsm combed cotton", "Pre-shrunk", "Reinforced collar", "Tag-free comfort"],
  },
  {
    id: "forest-knit-sweater", name: "Forest Knit Sweater", category: "knit", price: 22500, img: 9899978,
    rating: 4.8, reviews: 389, badge: "new",
    colors: [{ name: "Forest", hex: "#2f5d3a" }, { name: "Cream", hex: "#eee5d3" }],
    sizes: APPAREL,
    blurb: "A chunky merino-blend knit in a colour that makes every other layer look better. Soft, warm, never itchy.",
    details: ["Merino-cotton blend", "Ribbed cuffs & hem", "Gauge 7 chunky knit", "Cold hand wash"],
  },
  {
    id: "midnight-classic-cap", name: "Midnight Classic Cap", category: "caps", price: 9000, img: 12005662,
    rating: 4.8, reviews: 655,
    colors: [{ name: "Midnight", hex: "#0e0e12" }, { name: "Charcoal", hex: "#3a3a42" }],
    sizes: ONE,
    blurb: "A low-profile, all-black classic with a woven patch. Understated, sharp and ridiculously easy to style.",
    details: ["Low-profile fit", "Woven patch", "Strapback closure", "Breathable eyelets"],
  },
  {
    id: "everyday-straight-jeans", name: "Everyday Straight Jeans", category: "denim", price: 26000, compareAt: 32500, img: 16109950,
    rating: 4.7, reviews: 874, badge: "sale",
    colors: [{ name: "Light Wash", hex: "#8fa8c9" }, { name: "Mid Wash", hex: "#4f6d95" }, { name: "Black", hex: "#1a1a1e" }],
    sizes: ["30", "32", "34", "36", "38"],
    blurb: "A mid-rise straight leg with just enough stretch. Built to be your most-worn pair — and they get better with age.",
    details: ["2% elastane comfort stretch", "Mid-rise straight leg", "Reinforced stitching", "Fits true to size"],
  },
  {
    id: "noir-bucket-hat", name: "Noir Bucket Hat", category: "caps", price: 11500, img: 6457667, img2: 7956539,
    rating: 4.8, reviews: 317, badge: "trending",
    colors: [{ name: "Noir", hex: "#0e0e12" }, { name: "Mocha", hex: "#6e5648" }],
    sizes: ["S/M", "L/XL"],
    blurb: "A relaxed bucket with a soft 6cm brim in water-repellent nylon twill. Packs flat, shrugs off rain.",
    details: ["Water-repellent twill", "6cm brim", "Packable design", "Hidden stash pocket"],
  },
  {
    id: "street-pullover-hoodie", name: "Street Pullover Hoodie", category: "tops", price: 22000, img: 19461584,
    rating: 4.7, reviews: 451,
    colors: [{ name: "Stone", hex: "#c9c3b6" }, { name: "Slate", hex: "#4b5563" }, { name: "Ink", hex: "#16161a" }],
    sizes: APPAREL,
    blurb: "Mid-weight french terry with a clean silhouette. Your go-to for errands, travel and everything in between.",
    details: ["340gsm french terry", "Flat drawcords", "Ribbed cuffs", "Pre-washed"],
  },
  {
    id: "metro-track-set", name: "Metro Track Set", category: "sets", price: 30500, img: 37056543,
    rating: 4.9, reviews: 603, badge: "new",
    colors: [{ name: "Heather Grey", hex: "#9a9aa3" }, { name: "Black", hex: "#111114" }],
    sizes: APPAREL,
    blurb: "Matching zip jacket and tapered joggers in a smooth tech-fleece. One outfit, zero decisions.",
    details: ["Jacket + jogger set", "Tech fleece, 300gsm", "Zip security pockets", "Tapered ankle"],
  },
  {
    id: "stone-washed-cap", name: "Stone Washed Cap", category: "caps", price: 10000, img: 15148222,
    rating: 4.8, reviews: 288,
    colors: [{ name: "Faded Black", hex: "#2a2a30" }, { name: "Faded Sage", hex: "#8a9378" }, { name: "Faded Rose", hex: "#c79a95" }],
    sizes: ONE,
    blurb: "A garment-dyed, stone-washed dad cap that looks perfectly worn-in out of the box.",
    details: ["Garment-dyed cotton", "Curved brim", "Tonal embroidery", "Metal buckle"],
  },
  {
    id: "rib-knit-jumper", name: "Rib Knit Jumper", category: "knit", price: 21000, img: 10571777,
    rating: 4.7, reviews: 264,
    colors: [{ name: "Oat", hex: "#e4d9c4" }, { name: "Camel", hex: "#b98a55" }],
    sizes: APPAREL,
    blurb: "A soft rib-knit pullover with a clean collar. Dresses up, dresses down, feels like a hug.",
    details: ["Soft rib knit", "Regular fit", "Stretch cuffs", "Machine washable"],
  },
  {
    id: "cobalt-sport-cap", name: "Cobalt Sport Cap", category: "caps", price: 9500, img: 9321573,
    rating: 4.6, reviews: 213,
    colors: [{ name: "Cobalt", hex: "#2f56d6" }, { name: "Navy", hex: "#16213f" }],
    sizes: ONE,
    blurb: "A lightweight, quick-dry performance cap with laser-cut vents. Made for runs, courts and long days out.",
    details: ["Quick-dry fabric", "Laser-cut vents", "UPF 50+", "Reflective trim"],
  },
  {
    id: "crimson-track-set", name: "Crimson Track Set", category: "sets", price: 31500, img: 30695283, img2: 30695287,
    rating: 4.8, reviews: 332, badge: "trending",
    colors: [{ name: "Crimson/Black", hex: "#b4232a" }, { name: "Black/White", hex: "#111114" }],
    sizes: APPAREL,
    blurb: "Bold colour-blocked track jacket and pants with contrast piping. Made to be noticed.",
    details: ["Colour-block design", "Contrast piping", "Elastic cuffs", "Full-zip jacket"],
  },
  {
    id: "indigo-trucker-jacket", name: "Indigo Trucker Jacket", category: "denim", price: 30000, img: 6764728, img2: 6764725,
    rating: 4.8, reviews: 296,
    colors: [{ name: "Indigo", hex: "#33476b" }, { name: "Stone", hex: "#a5b4c9" }],
    sizes: APPAREL,
    blurb: "A slightly cropped trucker with a boxy shoulder. The layer that makes simple outfits look considered.",
    details: ["Cropped boxy fit", "Washed 11oz denim", "Button-flap pockets", "Adjustable waist tabs"],
  },
  {
    id: "ivory-court-cap", name: "Ivory Court Cap", category: "caps", price: 9000, img: 16648911, img2: 19046783,
    rating: 4.7, reviews: 198,
    colors: [{ name: "Ivory", hex: "#f2ecde" }, { name: "Pistachio", hex: "#b9c8a1" }],
    sizes: ONE,
    blurb: "A clean, court-inspired cap with a soft crown and a slim brim. Fresh with a white tee, easy with all of it.",
    details: ["Soft cotton crown", "Slim curved brim", "Tonal strap", "Embroidered mark"],
  },
  {
    id: "mustard-roll-neck", name: "Mustard Roll-neck", category: "knit", price: 23500, img: 3170635,
    rating: 4.9, reviews: 241, badge: "new",
    colors: [{ name: "Mustard", hex: "#c9962a" }, { name: "Black", hex: "#16161a" }],
    sizes: APPAREL,
    blurb: "A fine-gauge roll-neck with a collar that stays put. The most-worn thing in the cool months.",
    details: ["Fine-gauge knit", "Roll collar", "Slim fit", "Wool-free & itch-free"],
  },
  {
    id: "olive-track-set", name: "Olive Track Set", category: "sets", price: 29500, img: 18078162,
    rating: 4.8, reviews: 276,
    colors: [{ name: "Olive", hex: "#5f6a45" }, { name: "Charcoal", hex: "#3a3a42" }],
    sizes: APPAREL,
    blurb: "A relaxed zip-through set in muted olive with white piping. Easy on, easy to wear everywhere.",
    details: ["Jacket + jogger set", "Brushed fleece", "Side pockets", "Ribbed trims"],
  },
  {
    id: "city-cargo-pants", name: "City Cargo Pants", category: "denim", price: 19500, img: 16455696, img2: 18393526,
    rating: 4.6, reviews: 174,
    colors: [{ name: "Stone", hex: "#b8a98a" }, { name: "Olive", hex: "#5f6a45" }, { name: "Black", hex: "#1a1a1e" }],
    sizes: ["30", "32", "34", "36", "38"],
    blurb: "Relaxed cargo pants with roomy pockets and a clean leg. Streetwear, sorted.",
    details: ["6 utility pockets", "Relaxed leg", "Adjustable hem", "Cotton twill"],
  },
];

export const categoryFilters = [
  { id: "all", label: "All styles" },
  { id: "caps", label: "Caps & hats" },
  { id: "tops", label: "Hoodies & tees" },
  { id: "knit", label: "Knitwear" },
  { id: "denim", label: "Denim & pants" },
  { id: "sets", label: "Matching sets" },
];

export const countByCategory = (filter) => (filter === "all" ? products.length : products.filter((p) => p.category === filter).length);
export const capProducts = products.filter((p) => p.category === "caps");
export const defaultSize = (product) => (product.sizes.includes("M") ? "M" : product.sizes[0]);
export const TRIO_DISCOUNT = 0.2;

export const categoryTiles = [
  { id: "caps", filter: "caps", title: "Caps & hats", blurb: "Snapbacks, dad caps, buckets. Finish every fit.", img: 31162881, pos: "50% 50%", span: "tile--hero" },
  { id: "hoodies", filter: "tops", title: "Hoodies & tees", blurb: "Heavyweight comfort that looks intentional.", img: 9775765, pos: "50% 18%", span: "tile--tall" },
  { id: "denim", filter: "denim", title: "Denim & pants", blurb: "Built to be lived in.", img: 6764728, pos: "50% 0%", span: "" },
  { id: "knit", filter: "knit", title: "Knitwear", blurb: "Soft, warm, never itchy.", img: 9899978, pos: "50% 20%", span: "" },
  { id: "basics", filter: "tops", title: "Everyday basics", blurb: "Tees you'll buy in every colour.", img: 9775825, pos: "50% 20%", span: "" },
  { id: "street", filter: "all", title: "Streetwear", blurb: "Fresh fits, in store now.", img: 14967410, pos: "50% 25%", span: "" },
  { id: "sets", filter: "sets", title: "Matching sets", blurb: "One outfit. Zero decisions.", img: 30695287, pos: "50% 45%", span: "tile--wide" },
];

export const lookbookRow1 = [
  { img: 36801408, alt: "Young man in all-black streetwear on city steps", tag: "All black" },
  { img: 33332853, alt: "Young man wearing a cap against a tiled roof", tag: "Rooftop" },
  { img: 12983589, alt: "Monochrome portrait of a man in a cap and sunglasses", tag: "Mono" },
  { img: 5910473, alt: "Man in a denim jacket and sunglasses", tag: "Denim shades" },
  { img: 14040685, alt: "Man in a suit and cap sitting on the pavement at night", tag: "Cap + tailoring" },
  { img: 18393526, alt: "Young man in cargo pants and sunglasses at night", tag: "Cargo night" },
  { img: 30415877, alt: "Man in casual streetwear under a clear sky", tag: "Daylight" },
  { img: 3938465, alt: "Black and white portrait of a man in a knitted sweater", tag: "Knit mono" },
  { img: 41268695, alt: "Man in a red outfit leaning on a van", tag: "Red alert" },
  { img: 9102964, alt: "Man in a white knitted sweater sitting outdoors", tag: "White knit" },
];

export const lookbookRow2 = [
  { img: 13424781, alt: "Young man with hands in pockets on a city street", tag: "City street" },
  { img: 14437344, alt: "Man in street fashion standing on an urban road", tag: "Road" },
  { img: 8408671, alt: "Man in a beanie and sweatshirt by a blue door", tag: "Beanie season" },
  { img: 24770052, alt: "Man in sunglasses on a sunny rooftop terrace", tag: "Rooftop sun" },
  { img: 20775155, alt: "Bearded man with tattoos in a knit sweater", tag: "Ink" },
  { img: 33962426, alt: "Man in sunglasses and a hoodie", tag: "Hoodie" },
  { img: 35156165, alt: "Man in a patterned shirt and red cap", tag: "Red cap" },
  { img: 10516953, alt: "Black and white side portrait of a man wearing a cap", tag: "Side profile" },
  { img: 11503417, alt: "Young man in a denim jacket seated in a studio", tag: "Denim" },
  { img: 10004179, alt: "Young man in a denim shirt and ripped jeans on a stool", tag: "Ripped" },
];

export const miniQuotes = [
  { q: "Best cap I own. Period.", n: "Daniel K." },
  { q: "The hoodie is heavy, soft and fits perfectly.", n: "Tunde A." },
  { q: "Delivery was ridiculously fast.", n: "Jordan P." },
  { q: "Jeans that finally fit off the rack.", n: "Emeka N." },
  { q: "Ordered the Cap Trio — wearing all three.", n: "Kwame M." },
  { q: "Quality is way above the price.", n: "Yusuf B." },
  { q: "Tried it on in store, walked out with it.", n: "Tunde A." },
  { q: "My go-to for gifts now.", n: "Daniel K." },
];

export const testimonials = [
  { name: "Tunde A.", location: "Lagos, NG", img: 15148222, quote: "The hoodie is heavy, soft and the fit is exactly like the photos. I've already ordered it in two more colours.", product: "Oversized Fleece Hoodie", productImg: 9775765 },
  { name: "Daniel K.", location: "Toronto, CA", img: 16778677, quote: "I get stopped about my Apex Snapback weekly. Quality is way beyond the price — the stitching, the brim, everything.", product: "Apex Snapback", productImg: 18162935 },
  { name: "Emeka N.", location: "Abuja, NG", img: 36801408, quote: "Finally, jeans that fit without a tailor. Delivery was fast and the swap process was painless when I sized down.", product: "Everyday Straight Jeans", productImg: 16109950 },
  { name: "Kwame M.", location: "Accra, GH", img: 32969409, quote: "Bought the Cap Trio on a whim. Now I rotate all three and my friends keep asking where they're from. Easy 10/10.", product: "Cap Trio", productImg: 31162881 },
  { name: "Yusuf B.", location: "Lagos, NG", img: 33332853, quote: "The knitwear is so soft. I wear the Forest sweater at least three times a week and it still looks brand new.", product: "Forest Knit Sweater", productImg: 9899978 },
  { name: "Jordan P.", location: "London, UK", img: 5758440, quote: "Order arrived in two days, packaged nicely. The Metro Track Set is my new uniform. TOP-TC just gets it.", product: "Metro Track Set", productImg: 37056543 },
];

export const faqs = [
  {
    q: "Where is the store, and when is it open?",
    a: "You'll find TOP-TC Enterprise at 8 Mufutau Shobola St, Ifako-Ijaiye, Lagos 101232 (plus code J8RP+J8 Lagos). We close at 7 pm — call 0803 286 6467 if you'd like to confirm anything before you visit. <a href=\"#location\">See store details</a>",
  },
  {
    q: "Can I shop in store, pick up an order or get delivery?",
    a: "Yes — all three. Come in and shop in store, pick up an order you've placed, or have it delivered to you. Whichever suits you.",
  },
  {
    q: "How do I find my size?",
    a: "Each product lists the sizes available, and our fit notes tell you if a style runs true, relaxed or slim. Not sure? Call the store on 0803 286 6467 or visit us and we'll help you find the right fit.",
  },
  {
    q: "How long does delivery take, and what does it cost?",
    a: "Orders placed before 2pm are dispatched the same day. Delivery is free on orders over ₦50,000; below that, a flat delivery fee applies and is shown at checkout.",
  },
  {
    q: "What's your return and exchange policy?",
    a: "If something isn't right, you can exchange or return it within 30 days of purchase, as long as it's unworn with tags attached. Bring it to the store or contact us to arrange an exchange.",
  },
  {
    q: "Are your caps adjustable? Will they fit my head?",
    a: "Yes. Every cap has an adjustable closure (snap, strap or buckle) that covers roughly 54–62 cm, and our bucket hats come in S/M and L/XL. Structured caps hold their shape thanks to a reinforced front panel.",
  },
  {
    q: "What are your clothes made from?",
    a: "Combed cotton tees and hoodies, brushed fleece, merino-blend knits and rigid denim — all pre-washed and pre-shrunk. Fabric weights are listed on each product so you know exactly what you're buying.",
  },
];

export const bundles = [
  {
    id: "trio", name: "The Cap Trio", tagline: "Your daily rotation, sorted.", price: 23500, compareAt: 29400, img: 9775765, pos: "50% 4%",
    items: ["Any 3 caps of your choice", "Cap pouch included", "Free delivery", "Free 30-day exchanges"],
    cta: "Build your trio", featured: false, link: "#trio",
  },
  {
    id: "weekend", name: "The Weekend Fit", tagline: "A full outfit, ready to wear.", price: 58000, compareAt: 72500, img: 10106995, pos: "50% 6%",
    items: ["Fleece hoodie", "Heavyweight tee", "Straight jeans", "A cap of your choice", "Free express delivery"],
    cta: "Add the weekend fit", featured: true,
  },
  {
    id: "rotation", name: "The Full Rotation", tagline: "The complete wardrobe reset.", price: 145000, compareAt: 201000, img: 18078162, pos: "50% 4%",
    items: ["2 hoodies + 1 knit", "3 heavyweight tees", "2 bottoms of your choice", "3 caps + bucket hat", "Gift box + priority dispatch"],
    cta: "Add the full rotation", featured: false,
  },
];
