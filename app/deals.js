// Bargain Beacon deal data — Black Friday 2026.
// Each price was read on 28 Nov 2026 from a deals source that names the
// store (9to5Toys, Best Buy's Black Friday release, Yahoo's shopping
// roundup, Nintendo, Target's ad). Sale and usual prices are the source's
// own figures; the discount shown is always computed from those two
// prices, so the maths adds up. The "signal" is our honest verdict:
//   new-low  — lowest price the source has ever tracked for it
//   strong   — a deep cut at or below the usual sale price
//   routine  — a real cut, but small or often repeated
//   inflated — the "was" price is a boutique list price; saving overstated
const DEALS = [
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro wireless over-ear headphones",
    category: "Audio", store: "Walmart",
    sale: 99.00, was: 299.00,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    signal: "new-low",
    evidence: "$99 is far below Target's $139.99 for the same pair.",
    source: "TradingView / Benzinga, 27 Nov 2026",
    checked: "28 Nov 2026",
    note: "Target lists the matte pink pair at $139.99."
  },
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    category: "Audio", store: "Amazon",
    sale: 149.00, was: 249.00,
    link: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    signal: "new-low",
    evidence: "Lowest price 9to5Toys has ever tracked at Amazon.",
    source: "9to5Toys, 23 Nov 2026",
    checked: "28 Nov 2026",
    note: "Also $149 at Walmart and $149.99 at Best Buy."
  },
  {
    id: "apple-watch-se3",
    name: "Apple Watch SE 3 (40mm GPS)",
    category: "Wearables", store: "Amazon",
    sale: 179.00, was: 249.00,
    link: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm",
    signal: "new-low",
    evidence: "All-time low, per 9to5Toys; also $179 at Walmart.",
    source: "9to5Toys, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Best Buy lists the same watch at $199."
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K",
    category: "Smart Home", store: "Amazon",
    sale: 20.00, was: 60.00,
    link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K",
    signal: "strong",
    evidence: "$20 beats the usual $25 sale price for this stick.",
    source: "9to5Toys, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Amazon's own device, so the cut is direct."
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 noise-cancelling headphones",
    category: "Audio", store: "Best Buy",
    sale: 169.00, was: 398.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    signal: "strong",
    evidence: "$229 off list; the deepest cut on a flagship ANC pair this sale.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    checked: "28 Nov 2026",
    note: "Black, in stock online and in store."
  },
  {
    id: "dyson-v9",
    name: "Dyson V9 Motorbar cordless vacuum",
    category: "Home", store: "Walmart",
    sale: 270.00, was: 600.00,
    link: "https://www.walmart.com/search?q=Dyson+V9+Motorbar",
    signal: "strong",
    evidence: "55% off; the same vacuum is $269.99 at Target.",
    source: "Yahoo shopping roundup, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Up to 40 minutes of runtime per charge."
  },
  {
    id: "bose-qc",
    name: "Bose QuietComfort Headphones",
    category: "Audio", store: "Amazon",
    sale: 169.00, was: 359.00,
    link: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones",
    signal: "strong",
    evidence: "53% off; Bose's flagship comfort pair at half price.",
    source: "Yahoo shopping roundup, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Also up to 50% off Bose at Target's Cyber Monday sale."
  },
  {
    id: "tcl-65-fire-tv",
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV",
    category: "TV", store: "Best Buy",
    sale: 229.99, was: 469.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    signal: "strong",
    evidence: "$240 off; the cheapest big-screen TV of Black Friday 2026.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    checked: "28 Nov 2026",
    note: "Doorbuster quantities are limited, no rain checks."
  },
  {
    id: "roomba-105",
    name: "iRobot Roomba 105 robot vacuum / mop combo",
    category: "Home", store: "Amazon",
    sale: 169.00, was: 320.00,
    link: "https://www.amazon.com/s?k=iRobot+Roomba+105",
    signal: "strong",
    evidence: "$151 off a vacuum-and-mop combo.",
    source: "Yahoo shopping roundup, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Vacuums and mops in one pass."
  },
  {
    id: "crock-pot-7qt",
    name: "Crock-Pot 7-quart manual slow cooker",
    category: "Kitchen", store: "Walmart",
    sale: 35.00, was: 80.00,
    link: "https://www.walmart.com/search?q=Crock-Pot+7+quart+slow+cooker",
    signal: "strong",
    evidence: "56% off a kitchen staple that rarely goes this low.",
    source: "Yahoo shopping roundup, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Manual controls, 7-quart capacity for family meals."
  },
  {
    id: "beats-solo-buds",
    name: "Beats Solo Buds (Ivory)",
    category: "Audio", store: "Walmart",
    sale: 34.00, was: 79.99,
    link: "https://www.walmart.com/search?q=Beats+Solo+Buds",
    signal: "strong",
    evidence: "57% off brand-new Bluetooth earbuds.",
    source: "FINCHANNEL, 27 Nov 2026",
    checked: "28 Nov 2026",
    note: "Price is for the ivory colour; other colours differ."
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14-inch 2K OLED Touch laptop",
    category: "Computing", store: "Best Buy",
    sale: 449.99, was: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED",
    signal: "strong",
    evidence: "$350 off an OLED touchscreen laptop; 8GB RAM, 256GB storage.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    checked: "28 Nov 2026",
    note: "Fine for browsing and schoolwork; tight for heavy multitasking."
  },
  {
    id: "kindle-colorsoft",
    name: "Amazon Kindle Colorsoft (2024)",
    category: "Computing", store: "Amazon",
    sale: 169.99, was: 289.99,
    link: "https://www.amazon.com/s?k=Kindle+Colorsoft",
    signal: "strong",
    evidence: "$120 off the colour e-reader.",
    source: "TechRadar via FINCHANNEL, 27 Nov 2026",
    checked: "28 Nov 2026",
    note: "Colour display for comics, maps and illustrations."
  },
  {
    id: "airtag-2",
    name: "Apple AirTag 2 (1-pack)",
    category: "Smart Home", store: "Best Buy",
    sale: 18.00, was: 29.00,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirTag+2",
    signal: "strong",
    evidence: "$18 beats Amazon's $23 for the same tracker.",
    source: "9to5Toys, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Walmart also lists it at $18."
  },
  {
    id: "kindle-paperwhite",
    name: "Amazon Kindle Paperwhite (16GB)",
    category: "Computing", store: "Amazon",
    sale: 129.99, was: 199.99,
    link: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    signal: "strong",
    evidence: "$70 off; the standard e-reader at its sale-week price.",
    source: "TechRadar via FINCHANNEL, 27 Nov 2026",
    checked: "28 Nov 2026",
    note: "Amazon's Black Friday Week runs through 30 Nov."
  },
  {
    id: "ninja-kitchen",
    name: "Ninja Kitchen System with BlendSense",
    category: "Kitchen", store: "Amazon",
    sale: 179.00, was: 249.00,
    link: "https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense",
    signal: "strong",
    evidence: "$70 off a full blender and food-processor set.",
    source: "Neeshu Black Friday roundup, 21 Nov 2026",
    checked: "28 Nov 2026",
    note: "BlendSense auto-adjusts power for the ingredients."
  },
  {
    id: "galaxy-s26-fe",
    name: "Samsung Galaxy S26 FE (128GB, unlocked)",
    category: "Computing", store: "Best Buy",
    sale: 499.99, was: 699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    signal: "strong",
    evidence: "$200 off the unlocked phone.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    checked: "28 Nov 2026",
    note: "No carrier contract needed at this price."
  },
  {
    id: "apple-watch-s12",
    name: "Apple Watch Series 12 GPS (42mm)",
    category: "Wearables", store: "Amazon",
    sale: 299.00, was: 399.00,
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    signal: "strong",
    evidence: "$100 off the newest Series watch; Walmart matches $299.",
    source: "9to5Toys, 23 Nov 2026",
    checked: "28 Nov 2026",
    note: "Best Buy lists it at $329."
  },
  {
    id: "airpods-max-2",
    name: "Apple AirPods Max 2",
    category: "Audio", store: "Amazon",
    sale: 419.00, was: 549.00,
    link: "https://www.amazon.com/s?k=AirPods+Max+2",
    signal: "strong",
    evidence: "$130 off Apple's flagship over-ears.",
    source: "AppleInsider, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Also $419 at Best Buy."
  },
  {
    id: "macbook-air-m5",
    name: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    category: "Computing", store: "Amazon",
    sale: 989.00, was: 1299.00,
    link: "https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5",
    signal: "strong",
    evidence: "$310 off beats Apple's $200 gift-card offer and the $1,199 student price.",
    source: "9to5Toys, 23 Nov 2026",
    checked: "28 Nov 2026",
    note: "Same laptop is $999 at Best Buy."
  },
  {
    id: "keurig-k-express",
    name: "Keurig K-Express single-serve coffee maker",
    category: "Kitchen", store: "Amazon",
    sale: 59.00, was: 89.00,
    link: "https://www.amazon.com/s?k=Keurig+K-Express",
    signal: "routine",
    evidence: "A fair cut, but this maker often sells near $59 on sale.",
    source: "Neeshu Black Friday roundup, 21 Nov 2026",
    checked: "28 Nov 2026",
    note: "Good stocking-filler price, not a rare low."
  },
  {
    id: "google-home-speaker",
    name: "Google Home Speaker",
    category: "Smart Home", store: "Amazon",
    sale: 80.00, was: 100.00,
    link: "https://www.amazon.com/s?k=Google+Home+Speaker",
    signal: "routine",
    evidence: "Only 20% off; smart speakers see deeper cuts on Cyber Monday.",
    source: "9to5Toys, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Wait for Cyber Monday if this is the one you want."
  },
  {
    id: "switch2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World bundle",
    category: "Gaming", store: "Target",
    sale: 499.99, was: 549.99,
    link: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    signal: "routine",
    evidence: "Only $50 off, but the first cut ever on this bundle.",
    source: "Nintendo Black Friday page, 23 Nov 2026",
    checked: "28 Nov 2026",
    note: "Offer runs 22 Nov - 5 Dec at participating retailers."
  },
  {
    id: "airpods-4",
    name: "Apple AirPods 4",
    category: "Audio", store: "Walmart",
    sale: 89.00, was: 129.99,
    link: "https://www.walmart.com/search?q=Apple+AirPods+4",
    signal: "strong",
    evidence: "$41 off the entry-level AirPods; a solid stocking filler.",
    source: "FINCHANNEL, 27 Nov 2026",
    checked: "28 Nov 2026",
    note: "Standard model without wireless charging case."
  },
  {
    id: "mk-crossbody",
    name: "Michael Kors East West Chain Crossbody bag",
    category: "Fashion", store: "Walmart",
    sale: 65.00, was: 278.00,
    link: "https://www.walmart.com/search?q=Michael+Kors+East+West+Chain+Crossbody",
    signal: "inflated",
    evidence: "The $278 list price is a boutique anchor; this bag routinely sells far below it.",
    source: "Yahoo shopping roundup, 22 Nov 2026",
    checked: "28 Nov 2026",
    note: "Still cheap for the bag, but the 77% figure overstates the saving."
  }
];

const CHECKED_LABEL = "Checked 28 Nov 2026";
const SALE_ENDS = "Most sales end 29-30 Nov 2026";
