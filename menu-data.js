const SPECIALS = [
  {
    id: "sp-1",
    name: "Lucknowi Dum Handi Mutton Biryani",
    course: "breads",
    price: 545,
    veg: false,
    gradient: "linear-gradient(135deg, #9a3412, #451a03)",
    emoji: "🍲",
    desc: "Slow-sealed in a clay matka with aged basmati, Pampore saffron, rosewater & burhani raita.",
    tags: ["spicy"]
  },
  {
    id: "sp-2",
    name: "24-Hour Smoked Dal Makhani",
    course: "mains",
    price: 365,
    veg: true,
    gradient: "linear-gradient(135deg, #7c2d12, #1c1917)",
    emoji: "🥘",
    desc: "Whole black urad simmered overnight on dying embers with cultured white butter & kasuri methi.",
    tags: ["veg"]
  },
  {
    id: "sp-3",
    name: "Kulhad Kesar Badam Thandai",
    course: "drinks",
    price: 195,
    veg: true,
    gradient: "linear-gradient(135deg, #b45309, #78350f)",
    emoji: "🥛",
    desc: "Chilled almond, fennel, melon seed & saffron milk served in an earthy baked clay kulhad.",
    tags: ["veg", "jain"]
  }
];

const MENU_ITEMS = [
  // Chaat & Starters
  { id: "st-1", name: "Dilli Papdi & Dahi Bhalla Chaat", course: "starters", price: 215, veg: true, desc: "Crisp wheat wafers, soft lentil dumplings, sweet tamarind & spicy mint chutney with pomegranate.", tags: ["veg", "jain"] },
  { id: "st-2", name: "Tandoori Malai Paneer Tikka", course: "starters", price: 325, veg: true, desc: "Charcoal-roasted cottage cheese cubes marinated in hung curd, cardamom & kasuri methi.", tags: ["veg", "jain"] },
  { id: "st-3", name: "Crispy Golgappe / Pani Puri (8 pcs)", course: "starters", price: 145, veg: true, desc: "Suji puris served with teekha pudina water, hing jeera pani & meetha khajur chutney.", tags: ["veg", "vegan", "jain", "spicy"] },
  { id: "st-4", name: "Awadhi Murgh Malai Kebab", course: "starters", price: 385, veg: false, desc: "Tender boneless chicken skewers glazed with cream, white pepper & roasted garlic.", tags: [] },
  { id: "st-5", name: "Kundapur Ghee Roast Prawns", course: "starters", price: 475, veg: false, desc: "Coastal Karnataka tiger prawns tossed in fiery Byadgi chilli masala & pure A2 ghee.", tags: ["spicy"] },

  // Mains & Curries
  { id: "mn-1", name: "Old Delhi Butter Chicken", course: "mains", price: 425, veg: false, desc: "Char-grilled chicken tikka folded in silky heirloom tomato, cashew & makhani gravy.", tags: [] },
  { id: "mn-2", name: "Palak Paneer (Lasooni)", course: "mains", price: 345, veg: true, desc: "Fresh spinach purée tempered with cumin and roasted garlic, finished with malai paneer.", tags: ["veg", "jain"] },
  { id: "mn-3", name: "Chettinad Pepper Chicken", course: "mains", price: 415, veg: false, desc: "Aromatic Tamil Nadu curry with freshly pounded black pepper, fennel, star anise & curry leaves.", tags: ["spicy"] },
  { id: "mn-4", name: "Amritsari Pindi Chole", course: "mains", price: 305, veg: true, desc: "Slow-cooked chickpeas steeped with black tea, roasted anardana & ginger juliennes.", tags: ["veg", "vegan", "jain", "spicy"] },
  { id: "mn-5", name: "Subz Hyderabadi Korma", course: "mains", price: 335, veg: true, desc: "Seasonal vegetables simmered in toasted coconut, poppy seed, saffron & cashew gravy.", tags: ["veg", "jain"] },
  { id: "mn-6", name: "Ghee Roast Mysore Masala Dosa", course: "mains", price: 245, veg: true, desc: "Crisp fermented crepe lined with red garlic chutney, spiced aloo palya, sambar & chutneys.", tags: ["veg", "spicy"] },

  // Breads & Rice
  { id: "br-1", name: "Garlic & Coriander Butter Naan", course: "breads", price: 95, veg: true, desc: "Tandoor-blistered leavened flatbread brushed with roasted garlic butter.", tags: ["veg"] },
  { id: "br-2", name: "Flaky Malabar Parotta (2 pcs)", course: "breads", price: 115, veg: true, desc: "Hand-layered golden Kerala flatbread — perfect with Chettinad curries.", tags: ["veg"] },
  { id: "br-3", name: "Subz Dum Biryani (Serves 1–2)", course: "breads", price: 385, veg: true, desc: "Fragrant saffron basmati layered with paneer, jackfruit, fried onions & mint.", tags: ["veg", "jain", "spicy"] },
  { id: "br-4", name: "Jeera Ghee Pulao", course: "breads", price: 215, veg: true, desc: "Long-grain basmati tossed with crackling royal cumin seeds & fresh coriander.", tags: ["veg", "vegan", "jain"] },

  // Chai & Beverages
  { id: "dr-1", name: "Kulhad Masala Cutting Chai", course: "drinks", price: 95, veg: true, desc: "Strong Assam CTC brewed with crushed ginger, tulsi, clove & green cardamom.", tags: ["veg", "jain", "spicy"] },
  { id: "dr-2", name: "Madras Filter Kaapi (Brass Davara)", course: "drinks", price: 125, veg: true, desc: "Chikmagalur peaberry & chicory decoction frothed high with farm-fresh milk.", tags: ["veg", "jain"] },
  { id: "dr-3", name: "Punjabi Mango Lassi", course: "drinks", price: 165, veg: true, desc: "Thick whisked dahi blended with Ratnagiri Alphonso mango pulp & pistachios.", tags: ["veg", "jain"] },
  { id: "dr-4", name: "Nimbu Pudina Shikanji", course: "drinks", price: 110, veg: true, desc: "Spiced lime cooler with kala namak, roasted cumin & garden mint leaves.", tags: ["veg", "vegan", "jain"] },

  // Mithai & Desserts
  { id: "ds-1", name: "Warm Gulab Jamun with Kesar Rabri", course: "desserts", price: 195, veg: true, desc: "Khoya dumplings soaked in cardamom syrup topped with chilled reduced saffron milk.", tags: ["veg", "jain"] },
  { id: "ds-2", name: "Bengali Malai Rasmalai", course: "desserts", price: 215, veg: true, desc: "Soft chenna discs steeped in rose-pistachio kesar milk with silver varq.", tags: ["veg", "jain"] },
  { id: "ds-3", name: "Matka Mango & Pistachio Kulfi", course: "desserts", price: 175, veg: true, desc: "Dense slow-reduced traditional Indian ice cream served chilled in a clay pot.", tags: ["veg", "jain"] },
  { id: "ds-4", name: "Moong Dal Halwa (Pure Desi Ghee)", course: "desserts", price: 225, veg: true, desc: "Slow-roasted split lentil pudding garnished with toasted badam & saffron strands.", tags: ["veg", "jain"] }
];
