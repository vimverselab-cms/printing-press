/* data.js: papers, products and sample jobs. All rates are samples in taka. */
'use strict';
/* ratePerSqm: price of one square metre. swatch: colour of the sheet. texture: plain, gloss, fibre, weave, news. */
const PAPERS = [
  { id: "art-card-300", name: "Art card", gsm: 300, ratePerSqm: 45, swatch: "#FDFDFB", texture: "gloss", note: "Stiff and smooth. The usual choice for cards and covers." },
  { id: "matt-250", name: "Matt card", gsm: 250, ratePerSqm: 38, swatch: "#F4F3EE", texture: "plain", note: "No shine, easy to write on." },
  { id: "textured-300", name: "Textured card", gsm: 300, ratePerSqm: 95, swatch: "#EFE9DC", texture: "fibre", note: "A laid surface you can feel. Good for invitations." },
  { id: "art-paper-128", name: "Art paper", gsm: 128, ratePerSqm: 20, swatch: "#FFFFFF", texture: "gloss", note: "Light and glossy, folds cleanly." },
  { id: "offset-80", name: "Offset paper", gsm: 80, ratePerSqm: 11, swatch: "#F7F7F2", texture: "plain", note: "Plain writing paper for forms and pads." },
  { id: "newsprint-48", name: "Newsprint", gsm: 48, ratePerSqm: 6, swatch: "#DDD8CB", texture: "news", note: "The cheapest sheet. Colours look softer on it." },
  { id: "kraft-250", name: "Kraft board", gsm: 250, ratePerSqm: 42, swatch: "#C39A6B", texture: "fibre", note: "Brown and strong. Dark inks work best." },
  { id: "vinyl", name: "Vinyl", gsm: 100, ratePerSqm: 130, swatch: "#F9FBFC", texture: "gloss", note: "Plastic sticker film that survives water and oil." },
  { id: "flex", name: "Flex", gsm: 340, ratePerSqm: 110, swatch: "#EDF1F3", texture: "weave", note: "Woven PVC for outdoor banners." },
  { id: "pvc-card", name: "PVC card", gsm: 760, ratePerSqm: 900, swatch: "#FFFFFF", texture: "gloss", note: "Rigid plastic, the same size as a bank card." },
  { id: "ncr", name: "Carbonless pair", gsm: 55, ratePerSqm: 24, swatch: "#F6E3E8", texture: "plain", note: "White on top, pink below. Writing copies through." }
];
/* Finish ids are shared, the rate is set in each product. Two finishes with the same group cannot be combined. */
const FINISHES = {
  matt: { name: "Matt lamination", group: "lamination", note: "Soft, no fingerprints" },
  gloss: { name: "Gloss lamination", group: "lamination", note: "Shiny, stronger colour" },
  spotuv: { name: "Spot UV", note: "Raised gloss on a logo or a line" },
  foil: { name: "Gold foil", note: "Metallic stamp in one area" },
  round: { name: "Rounded corners", note: "3 mm radius" },
  fold: { name: "Folding", note: "Half, tri or Z fold" },
  crease: { name: "Creasing", note: "A clean fold line on thick card" },
  diecut: { name: "Die cut to shape", note: "Cut around your outline" },
  eyelet: { name: "Metal eyelets", note: "One every 60 cm" },
  pocket: { name: "Pole pocket", note: "Top and bottom, for a rod" },
  mount: { name: "Foam board mounting", note: "5 mm board, ready to stand" },
  number: { name: "Serial numbers", note: "Tell us the first number" },
  perforate: { name: "Perforation", note: "Tear-off line" },
  lanyard: { name: "Printed lanyard", note: "With a metal clip" },
  punch: { name: "Slot punch", note: "Hole for a clip" },
  handle: { name: "Paper rope handle", note: "Fitted by hand" },
  staple: { name: "Centre stapling", note: "Two staples in the fold" }
};
/* size: w and h are the flat, trimmed size in the given unit. scale multiplies the print and finishing rates for larger pieces.
   sheets: sheets of paper in one piece (100 pairs in a bill book). rush: false hides the 24 hour option.
   custom: lets the customer type a size, in the same unit as the first size. dpi: lowest sensible artwork resolution. */
const PRODUCTS = [
  { id: "business-cards", name: "Business cards", nameBn: "ভিজিটিং কার্ড", category: "Cards", image: 5706020, alt: "Blank white business cards on peach and green paper", text: "Small, stiff and trimmed square, so a stack sits flat in the box.",
    sizes: [{ id: "std", name: "Standard", w: 3.5, h: 2, unit: "in" }, { id: "eu", name: "European", w: 85, h: 55, unit: "mm" }, { id: "square", name: "Square", w: 2.5, h: 2.5, unit: "in" }],
    papers: ["art-card-300", "matt-250", "textured-300", "kraft-250"], colours: ["4/0", "4/4", "1/0"], colour: "4/4", finishes: { matt: 0.25, gloss: 0.22, spotuv: 0.6, foil: 1.1, round: 0.2 }, minQty: 100, qtySteps: [100, 250, 500, 1000, 2000, 5000], qty: 1000, baseRatePerUnit: 0.5, setupFee: 300, leadDays: 2, popular: 9 },
  { id: "invitations", name: "Invitation cards", nameBn: "দাওয়াত কার্ড", category: "Cards", image: 41106179, alt: "Invitation cards with a sealed green envelope", text: "For weddings, holud and openings, with a matching plain envelope if you ask for one.",
    sizes: [{ id: "a6", name: "A6", w: 105, h: 148, unit: "mm" }, { id: "5x7", name: "5 × 7", w: 5, h: 7, unit: "in", scale: 1.3 }, { id: "folded", name: "Folded A5", w: 210, h: 148, unit: "mm", scale: 1.7 }],
    papers: ["textured-300", "art-card-300", "matt-250"], colours: ["4/0", "4/4", "1/0"], colour: "4/0", finishes: { foil: 6, spotuv: 2.5, crease: 0.8, matt: 0.9 }, minQty: 50, qtySteps: [50, 100, 200, 300, 500, 1000], qty: 200, baseRatePerUnit: 4, setupFee: 500, leadDays: 4, popular: 6 },
  { id: "leaflets", name: "Leaflets", nameBn: "লিফলেট", category: "Flyers", image: 7648514, alt: "Fan of printed programme leaflets on a dark table", text: "Handouts and folded programmes. The size is the open sheet, before folding.",
    sizes: [{ id: "a5", name: "A5", w: 148, h: 210, unit: "mm" }, { id: "a4", name: "A4", w: 210, h: 297, unit: "mm", scale: 1.7 }, { id: "dl", name: "DL", w: 99, h: 210, unit: "mm", scale: 0.8 }],
    papers: ["art-paper-128", "offset-80", "newsprint-48"], colours: ["4/0", "4/4", "1/0"], colour: "4/4", finishes: { fold: 0.15, gloss: 0.6 }, minQty: 500, qtySteps: [500, 1000, 2000, 5000, 10000], qty: 2000, baseRatePerUnit: 0.7, setupFee: 900, leadDays: 2, popular: 8 },
  { id: "catalogues", name: "Catalogues", nameBn: "ক্যাটালগ", category: "Flyers", image: 11764419, alt: "Open stapled catalogue with glossy pages", text: "Sixteen pages, folded and stapled. Good for a product range or a yearly report.",
    sizes: [{ id: "a5-16", name: "A5, 16 pages", w: 297, h: 210, unit: "mm", flat: true }, { id: "a4-16", name: "A4, 16 pages", w: 420, h: 297, unit: "mm", scale: 1.8, flat: true }],
    sheets: 4, sheetName: "sheets", papers: ["art-paper-128", "offset-80"], colours: ["4/4"], colour: "4/4", finishes: { staple: 2, matt: 4 }, preset: ["staple"], minQty: 100, qtySteps: [100, 250, 500, 1000, 2000], qty: 500, baseRatePerUnit: 11, setupFee: 3200, leadDays: 6, rush: false, popular: 4 },
  { id: "posters", name: "Posters", nameBn: "পোস্টার", category: "Posters", image: 6373755, alt: "Blank white poster on a slatted wooden wall", text: "Wall posters from A3 to A1, printed flat and sent in a tube.",
    sizes: [{ id: "a3", name: "A3", w: 297, h: 420, unit: "mm" }, { id: "a2", name: "A2", w: 420, h: 594, unit: "mm", scale: 2 }, { id: "a1", name: "A1", w: 594, h: 841, unit: "mm", scale: 4 }],
    papers: ["art-paper-128", "matt-250", "newsprint-48"], colours: ["4/0", "1/0"], colour: "4/0", finishes: { gloss: 4, matt: 4.5, mount: 95 }, minQty: 10, qtySteps: [10, 25, 50, 100, 250, 500], qty: 100, baseRatePerUnit: 9, setupFee: 400, leadDays: 2, dpi: 200, popular: 5 },
  { id: "banners", name: "Flex banners", nameBn: "ব্যানার", category: "Banners", image: 36519146, alt: "Large blank outdoor banner in a yellow frame", text: "Outdoor banners for shops, gates and events. Type any size in feet.",
    sizes: [{ id: "6x3", name: "Shop front", w: 6, h: 3, unit: "ft" }, { id: "8x4", name: "Event", w: 8, h: 4, unit: "ft", scale: 1.78 }, { id: "3x6", name: "Standing", w: 3, h: 6, unit: "ft" }],
    custom: { min: 2, max: 40 }, papers: ["flex", "vinyl"], colours: ["4/0"], colour: "4/0", finishes: { eyelet: 60, pocket: 90 }, preset: ["eyelet"], minQty: 1, qtySteps: [1, 2, 5, 10, 20], qty: 2, baseRatePerUnit: 180, setupFee: 150, leadDays: 1, dpi: 72, popular: 7 },
  { id: "backdrops", name: "Event backdrops", nameBn: "ব্যাকড্রপ", category: "Banners", image: 40987442, alt: "Blank exhibition stand with a white backdrop and counter", text: "Stage and stall backdrops, printed in one piece up to ten feet high.",
    sizes: [{ id: "10x8", name: "Stall", w: 10, h: 8, unit: "ft" }, { id: "16x10", name: "Stage", w: 16, h: 10, unit: "ft", scale: 2 }],
    papers: ["flex", "vinyl"], colours: ["4/0"], colour: "4/0", finishes: { pocket: 220, eyelet: 140 }, preset: ["pocket"], minQty: 1, qtySteps: [1, 2, 3, 5], qty: 1, baseRatePerUnit: 800, setupFee: 300, leadDays: 2, dpi: 72, popular: 2 },
  { id: "stickers", name: "Sticker sheets", nameBn: "স্টিকার", category: "Stickers", image: 16605271, alt: "Sheets of small colourful die-cut stickers", text: "Many small stickers on one sheet, cut so each one peels off alone.",
    sizes: [{ id: "a5", name: "A5 sheet", w: 148, h: 210, unit: "mm" }, { id: "a4", name: "A4 sheet", w: 210, h: 297, unit: "mm", scale: 1.8 }, { id: "a3", name: "A3 sheet", w: 297, h: 420, unit: "mm", scale: 3.4 }],
    papers: ["vinyl", "art-paper-128"], colours: ["4/0"], colour: "4/0", finishes: { diecut: 5, gloss: 2, matt: 2.4 }, preset: ["diecut"], minQty: 25, qtySteps: [25, 50, 100, 250, 500, 1000], qty: 100, baseRatePerUnit: 8, setupFee: 400, leadDays: 2, popular: 8 },
  { id: "labels", name: "Product labels", nameBn: "লেবেল", category: "Stickers", image: 11159158, alt: "Glass jar with a blank white label on a wooden board", text: "Labels for jars, bottles and food boxes, supplied cut and ready to peel.",
    sizes: [{ id: "small", name: "Small", w: 50, h: 40, unit: "mm" }, { id: "medium", name: "Medium", w: 80, h: 60, unit: "mm", scale: 1.6 }, { id: "wrap", name: "Wrap around", w: 200, h: 60, unit: "mm", scale: 2.6 }],
    papers: ["vinyl", "art-paper-128", "kraft-250"], colours: ["4/0", "1/0"], colour: "4/0", finishes: { diecut: 0.35, gloss: 0.3, matt: 0.35, foil: 1.4 }, minQty: 250, qtySteps: [250, 500, 1000, 2500, 5000, 10000], qty: 1000, baseRatePerUnit: 0.7, setupFee: 450, leadDays: 3, popular: 6 },
  { id: "id-cards", name: "ID cards", nameBn: "আইডি কার্ড", category: "ID cards", image: "/assets/img/id-card.svg", alt: "Drawing of a plastic ID card on a blue lanyard", text: "Plastic cards with a name and photo on each one, for schools, offices and events.",
    sizes: [{ id: "cr80", name: "Bank card size", w: 86, h: 54, unit: "mm" }, { id: "event", name: "Event badge", w: 90, h: 130, unit: "mm", scale: 1.6 }],
    papers: ["pvc-card"], colours: ["4/0", "4/4"], colour: "4/4", finishes: { lanyard: 45, punch: 2 }, preset: ["punch"], minQty: 10, qtySteps: [10, 25, 50, 100, 250, 500], qty: 50, baseRatePerUnit: 24, setupFee: 200, leadDays: 3, popular: 5 },
  { id: "bill-books", name: "Bill books", nameBn: "ক্যাশ মেমো", category: "Bill books", image: "/assets/img/bill-book.svg", alt: "Drawing of a numbered bill book with a pink copy", text: "Cash memos, challans and money receipts. One hundred numbered pairs in each book.",
    sizes: [{ id: "a5", name: "A5", w: 148, h: 210, unit: "mm" }, { id: "a6", name: "A6", w: 105, h: 148, unit: "mm", scale: 0.65 }, { id: "a4", name: "A4", w: 210, h: 297, unit: "mm", scale: 1.8 }],
    sheets: 100, sheetName: "pairs", papers: ["ncr", "offset-80"], colours: ["1/0", "4/0"], colour: "1/0", finishes: { number: 12, perforate: 10 }, preset: ["number", "perforate"], minQty: 5, qtySteps: [5, 10, 20, 50, 100], qty: 10, baseRatePerUnit: 65, setupFee: 600, leadDays: 4, rush: false, popular: 6 },
  { id: "mailer-boxes", name: "Mailer boxes", nameBn: "প্যাকেজিং বক্স", category: "Packaging", image: 10445972, alt: "Open kraft mailer box with small boxes and leaves inside", text: "Boxes that ship flat and fold without glue. We print the flat sheet, then cut and crease it.",
    sizes: [{ id: "s", name: "Small, 6 × 4 × 2", w: 14, h: 12, unit: "in", flat: true }, { id: "m", name: "Medium, 9 × 6 × 3", w: 21, h: 18, unit: "in", scale: 1.7, flat: true }],
    papers: ["kraft-250", "art-card-300"], colours: ["1/0", "4/0"], colour: "1/0", finishes: { diecut: 4, matt: 4.5, spotuv: 5, foil: 7 }, preset: ["diecut"], minQty: 100, qtySteps: [100, 250, 500, 1000, 2000], qty: 500, baseRatePerUnit: 6, setupFee: 3500, leadDays: 7, rush: false, popular: 7 },
  { id: "paper-bags", name: "Paper bags", nameBn: "কাগজের ব্যাগ", category: "Packaging", image: 25533235, alt: "Brown kraft paper shopping bag", text: "Shopping bags with a flat base and a rope handle, printed with your logo.",
    sizes: [{ id: "s", name: "Small, 8 × 4 × 10", w: 25, h: 13, unit: "in", flat: true }, { id: "l", name: "Large, 12 × 5 × 14", w: 35, h: 18, unit: "in", scale: 1.5, flat: true }],
    papers: ["kraft-250", "art-card-300"], colours: ["1/0", "4/0"], colour: "1/0", finishes: { handle: 5, matt: 5, foil: 6 }, preset: ["handle"], minQty: 100, qtySteps: [100, 250, 500, 1000, 2000], qty: 500, baseRatePerUnit: 5, setupFee: 2500, leadDays: 7, rush: false, popular: 3 }
];
const CATEGORIES = ["Cards", "Flyers", "Posters", "Banners", "Stickers", "ID cards", "Bill books", "Packaging"];
/* Sample work: stock photos that show the kind of job. Replace them with photos of your own. */
const JOBS = [
  { id: "job-textile", title: "Patterned posters on the wide printer", product: "posters", finish: ["Vinyl", "Full colour"], image: 40241484, alt: "Wide-format printer laying down a patterned poster" },
  { id: "job-menu", title: "Menu cards for a dinner", product: "invitations", finish: ["Gold ink", "Art card 300 gsm"], image: 14867242, alt: "Black menu cards with gold print on a set table" },
  { id: "job-parcel", title: "Delivery box with a paper label", product: "labels", finish: ["Kraft board", "One colour"], image: 12053213, alt: "Kraft box with a printed address label" },
  { id: "job-jar", title: "Jar label on amber glass", product: "labels", finish: ["Matt lamination"], image: 7795851, alt: "Amber jar with a cork lid and a blank label" },
  { id: "job-book", title: "Stapled catalogue", product: "catalogues", finish: ["Art paper 128 gsm", "Centre stapling"], image: 4271624, alt: "Stack of open glossy catalogues" },
  { id: "job-black", title: "Black and white card pair", product: "business-cards", finish: ["Textured card", "Two stocks"], image: 5420989, alt: "Black and white blank business cards on grey" },
  { id: "job-box", title: "Lift-off lid gift box", product: "mailer-boxes", finish: ["Kraft board", "Die cut"], image: 17260160, alt: "Small kraft box inside a larger box on orange" }
];
