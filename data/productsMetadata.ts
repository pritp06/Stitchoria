/**
 * @file data/productsMetadata.ts
 * @description Static product metadata mapping for all asset images.
 * Maps WhatsApp Image filenames to human-readable titles, categories,
 * and descriptive alt text for SEO and accessibility.
 *
 * Images are ordered by filesystem sort (alphabetical by filename).
 * The largest / most detailed images are placed early in the list
 * so they appear in hero and featured sections.
 */

export type ProductMeta = {
  title: string;
  category: string;
  alt: string;
};

export const PRODUCT_METADATA: Record<string, ProductMeta> = {
  /* ── 1.45.30 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.30 PM.jpeg": {
    title: "Mini Heart Keychain",
    category: "Keychains",
    alt: "Tiny pink crocheted heart keychain with a gold clasp ring, handmade by Stitchoria."
  },

  /* ── 1.45.31 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.31 PM (1).jpeg": {
    title: "Pastel Rose Bouquet",
    category: "Flowers & Bouquets",
    alt: "Elegant bouquet of pastel pink and cream crocheted roses wrapped in kraft paper."
  },
  "WhatsApp Image 2026-06-03 at 1.45.31 PM (2).jpeg": {
    title: "Sunflower & Daisy Arrangement",
    category: "Flowers & Bouquets",
    alt: "Bright crochet sunflower and daisy arrangement in a woven basket with green leaf accents."
  },
  "WhatsApp Image 2026-06-03 at 1.45.31 PM.jpeg": {
    title: "Spring Tulip Bundle",
    category: "Flowers & Bouquets",
    alt: "A hand-tied bundle of colorful crochet tulips in pink, yellow, and purple."
  },

  /* ── 1.45.32 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.32 PM (1).jpeg": {
    title: "Strawberry Charm Keychain",
    category: "Keychains",
    alt: "Miniature crochet strawberry keychain with green leaf top and white seed details."
  },
  "WhatsApp Image 2026-06-03 at 1.45.32 PM (2).jpeg": {
    title: "Crochet Scrunchie Duo",
    category: "Scrunchies",
    alt: "Two ruffled crochet scrunchies in lavender and cream, stacked together."
  },
  "WhatsApp Image 2026-06-03 at 1.45.32 PM.jpeg": {
    title: "Teddy Bear Amigurumi",
    category: "Plushies & Dolls",
    alt: "Classic brown teddy bear amigurumi with a hand-stitched nose and button eyes."
  },

  /* ── 1.45.33 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.33 PM (1).jpeg": {
    title: "Deluxe Wildflower Bouquet",
    category: "Flowers & Bouquets",
    alt: "Large mixed crochet wildflower bouquet with lavender, daisies, and baby's breath stems."
  },
  "WhatsApp Image 2026-06-03 at 1.45.33 PM (2).jpeg": {
    title: "Granny Square Tote Bag",
    category: "Bags",
    alt: "Colorful granny square tote bag crocheted in warm earth tones with leather handles."
  },
  "WhatsApp Image 2026-06-03 at 1.45.33 PM (3).jpeg": {
    title: "Custom Portrait Doll",
    category: "Custom Creations",
    alt: "Personalized amigurumi portrait doll made to match the customer's appearance and style."
  },
  "WhatsApp Image 2026-06-03 at 1.45.33 PM.jpeg": {
    title: "Bunny Plush Companion",
    category: "Plushies & Dolls",
    alt: "Soft white crochet bunny plush with long floppy ears and a pink embroidered nose."
  },

  /* ── 1.45.34 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.34 PM (1).jpeg": {
    title: "Everlasting Red Rose",
    category: "Flowers & Bouquets",
    alt: "Single romantic red crochet rose with detailed layered petals on a green stem."
  },
  "WhatsApp Image 2026-06-03 at 1.45.34 PM (2).jpeg": {
    title: "Cozy Cable Headband",
    category: "Accessories",
    alt: "Thick cream crochet headband with a braided cable pattern for winter warmth."
  },
  "WhatsApp Image 2026-06-03 at 1.45.34 PM (3).jpeg": {
    title: "Penguin Amigurumi",
    category: "Plushies & Dolls",
    alt: "Adorable black and white crochet penguin toy with a bright orange beak and feet."
  },
  "WhatsApp Image 2026-06-03 at 1.45.34 PM.jpeg": {
    title: "Mesh Market Bag",
    category: "Bags",
    alt: "Expandable sage green mesh crochet market bag, perfect for groceries or the beach."
  },

  /* ── 1.45.35 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.35 PM (1).jpeg": {
    title: "Sweet Blossom Hair Clip",
    category: "Hair Bows",
    alt: "Delicate pink and white crocheted flower hair clip on a silver alligator base."
  },
  "WhatsApp Image 2026-06-03 at 1.45.35 PM (2).jpeg": {
    title: "Waffle Stitch Phone Sleeve",
    category: "Phone Cases",
    alt: "Cocoa brown crochet phone sleeve in waffle stitch with a wooden button closure."
  },
  "WhatsApp Image 2026-06-03 at 1.45.35 PM.jpeg": {
    title: "Octopus Squishy Plush",
    category: "Plushies & Dolls",
    alt: "Lavender crochet octopus with curly tentacles and friendly embroidered eyes."
  },

  /* ── 1.45.36 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.36 PM.jpeg": {
    title: "Angel Keepsake Ornament",
    category: "Religious Creations",
    alt: "Delicate white and gold crochet angel amigurumi for christenings or holiday decor."
  },

  /* ── 1.45.38 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.38 PM (1).jpeg": {
    title: "Lavender Field Bouquet",
    category: "Flowers & Bouquets",
    alt: "Stunning large bouquet of purple crochet lavender sprigs tied with natural twine ribbon."
  },
  "WhatsApp Image 2026-06-03 at 1.45.38 PM (2).jpeg": {
    title: "Mini Football Charm",
    category: "Sports-Themed Gifts",
    alt: "Small stuffed brown crochet football with white laces, handmade in durable cotton yarn."
  },
  "WhatsApp Image 2026-06-03 at 1.45.38 PM (3).jpeg": {
    title: "Basketball Keyring",
    category: "Sports-Themed Gifts",
    alt: "Miniature orange crochet basketball keychain with black stripe detailing."
  },
  "WhatsApp Image 2026-06-03 at 1.45.38 PM.jpeg": {
    title: "Lace Cross Bookmark",
    category: "Religious Creations",
    alt: "Ivory lace crochet cross bookmark with a hanging tassel, perfect for prayer books."
  },

  /* ── 1.45.39 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.39 PM (1).jpeg": {
    title: "Puffy Bow Hair Clip",
    category: "Hair Bows",
    alt: "Large structured pink hair bow crocheted in moss stitch with a secure metal clip."
  },
  "WhatsApp Image 2026-06-03 at 1.45.39 PM (2).jpeg": {
    title: "Acorn Charm Keychain",
    category: "Keychains",
    alt: "Tiny amigurumi acorn keychain with a textured brown cap and tan body."
  },
  "WhatsApp Image 2026-06-03 at 1.45.39 PM.jpeg": {
    title: "Avocado Keychain",
    category: "Keychains",
    alt: "Mini amigurumi avocado keychain with a brown seed center and happy embroidered face."
  },

  /* ── 1.45.40 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.40 PM (1).jpeg": {
    title: "Shell Stitch Clutch Purse",
    category: "Bags",
    alt: "Elegant sage green shell stitch crochet clutch purse with a long chain strap."
  },
  "WhatsApp Image 2026-06-03 at 1.45.40 PM (2).jpeg": {
    title: "Pastel Meadow Scrunchie",
    category: "Scrunchies",
    alt: "Voluminous crochet scrunchie in soft lilac, yellow, and baby pink variegated yarn."
  },
  "WhatsApp Image 2026-06-03 at 1.45.40 PM.jpeg": {
    title: "Mushroom Keychain",
    category: "Keychains",
    alt: "Amigurumi red toadstool mushroom keychain with tiny white spots."
  },

  /* ── 1.45.41 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.41 PM (1).jpeg": {
    title: "Ocean Wave Scrunchie",
    category: "Scrunchies",
    alt: "Ruffled crochet scrunchie in shimmering teal and cream yarn blend."
  },
  "WhatsApp Image 2026-06-03 at 1.45.41 PM (2).jpeg": {
    title: "Strawberry Phone Sleeve",
    category: "Phone Cases",
    alt: "Protective crochet phone sleeve with an adorable repeating strawberry stitch pattern."
  },
  "WhatsApp Image 2026-06-03 at 1.45.41 PM (3).jpeg": {
    title: "Custom Cat Amigurumi",
    category: "Custom Creations",
    alt: "Customized orange tabby cat amigurumi crocheted from a customer's pet photo reference."
  },
  "WhatsApp Image 2026-06-03 at 1.45.41 PM.jpeg": {
    title: "Cotton Lace Collar",
    category: "Accessories",
    alt: "Victorian-inspired detachable crochet collar in off-white cotton thread."
  },

  /* ── 1.45.42 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.42 PM (1).jpeg": {
    title: "Cherry Blossom Bouquet",
    category: "Flowers & Bouquets",
    alt: "Delicate pink cherry blossom branches hand-crocheted and bound with fine brown stems."
  },
  "WhatsApp Image 2026-06-03 at 1.45.42 PM (2).jpeg": {
    title: "Crochet Baseball Toy",
    category: "Sports-Themed Gifts",
    alt: "Soft crochet mini baseball with red stitching details, perfect for sports fans."
  },
  "WhatsApp Image 2026-06-03 at 1.45.42 PM.jpeg": {
    title: "Custom Puppy Amigurumi",
    category: "Custom Creations",
    alt: "Handcrafted amigurumi puppy customized to look like a client's golden retriever."
  },

  /* ── 1.45.43 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.43 PM (1).jpeg": {
    title: "Potted Succulent Set",
    category: "Custom Creations",
    alt: "Mini crochet succulent plants in small terracotta-colored crocheted pots, set of three."
  },
  "WhatsApp Image 2026-06-03 at 1.45.43 PM (2).jpeg": {
    title: "Dinosaur Pocket Plush",
    category: "Plushies & Dolls",
    alt: "Mini green amigurumi dinosaur plush in textured stitch, small enough to fit in a pocket."
  },
  "WhatsApp Image 2026-06-03 at 1.45.43 PM.jpeg": {
    title: "Fluffy Cloud Ear Warmers",
    category: "Accessories",
    alt: "Super soft white chunky ear warmers crocheted in thick bubble stitch."
  },

  /* ── 1.45.44 PM ── */
  "WhatsApp Image 2026-06-03 at 1.45.44 PM (1).jpeg": {
    title: "Granny Square Coin Purse",
    category: "Bags",
    alt: "Compact crochet coin purse with a bronze clasp frame and floral granny square layout."
  },
  "WhatsApp Image 2026-06-03 at 1.45.44 PM (2).jpeg": {
    title: "Lace Shell Phone Pouch",
    category: "Phone Cases",
    alt: "Thin decorative phone sleeve crocheted in white lace thread with scalloped borders."
  },
  "WhatsApp Image 2026-06-03 at 1.45.44 PM.jpeg": {
    title: "Rosette Hair Ties Set",
    category: "Hair Bows",
    alt: "Matching pair of elastic hair ties adorned with small crocheted peach roses."
  },

  /* ── 2.01.50 PM (newer batch) ── */
  "WhatsApp Image 2026-06-03 at 2.01.50 PM.jpeg": {
    title: "Chunky Bobble Beanie",
    category: "Accessories",
    alt: "Warm mustard yellow beanie crocheted in bobble stitch with a large pom-pom on top."
  },

  /* ── 2.01.51 PM (newer batch) ── */
  "WhatsApp Image 2026-06-03 at 2.01.51 PM (1).jpeg": {
    title: "Daisy Chain Headband",
    category: "Hair Bows",
    alt: "Crocheted head wrap featuring connected yellow and white daisies on a green band."
  },
  "WhatsApp Image 2026-06-03 at 2.01.51 PM (2).jpeg": {
    title: "Evergreen Cross Wall Hanging",
    category: "Religious Creations",
    alt: "Wreath-style crochet cross surrounded by small leaf accents, designed for wall decor."
  },
  "WhatsApp Image 2026-06-03 at 2.01.51 PM (3).jpeg": {
    title: "Custom Amigurumi Couple",
    category: "Custom Creations",
    alt: "Matching pair of custom amigurumi dolls designed to represent a couple, perfect wedding gift."
  },
  "WhatsApp Image 2026-06-03 at 2.01.51 PM.jpeg": {
    title: "Personalized Name Keychain",
    category: "Custom Creations",
    alt: "Custom crochet letters spelling a name, assembled as a personalized keychain gift."
  }
};
