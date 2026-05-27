export const AMAZON_TAG = "giftradar03-20";

export const DB = [
  // Tech
  { id: 't1', title: 'Premium Wireless ANC Headphones', price: 299, category: 'Tech', tags: ['Audio/Music'], icon: 'fa-headphones', query: 'Premium+Wireless+ANC+Headphones', pros: ['Industry-leading noise cancellation', '30-hour battery life', 'Multi-device pairing'], cons: ['Premium price point', 'Slightly bulky case'] },
  { id: 't2', title: 'Retro Mechanical Gaming Keyboard', price: 120, category: 'Tech', tags: ['Gaming'], icon: 'fa-keyboard', query: 'Retro+Mechanical+Gaming+Keyboard', pros: ['Tactile satisfying switches', 'Customizable RGB backlighting', 'Durable build quality'], cons: ['Loud typing noise', 'Wired connection only'] },
  { id: 't3', title: 'Smart Home Hub Display', price: 90, category: 'Tech', tags: ['Smart Home'], icon: 'fa-display', query: 'Smart+Home+Hub+Display', pros: ['Centralizes smart home control', 'Excellent voice recognition', 'Digital photo frame feature'], cons: ['Requires compatible smart devices', 'Privacy concerns for some'] },
  { id: 't4', title: 'Compact Vlogging Ring Light Kit', price: 45, category: 'Tech', tags: ['Vlogging/Photography'], icon: 'fa-camera', query: 'Compact+Vlogging+Ring+Light+Kit', pros: ['Flattering lighting for videos', 'Includes adjustable tripod', 'Portable design'], cons: ['Not bright enough for large rooms', 'USB powered only'] },
  { id: 't5', title: 'High-Fidelity Bluetooth Turntable', price: 180, category: 'Tech', tags: ['Audio/Music'], icon: 'fa-record-vinyl', query: 'High-Fidelity+Bluetooth+Turntable', pros: ['Combines analog sound with wireless tech', 'Beautiful wooden finish', 'Easy setup'], cons: ['Requires external speakers', 'Vinyl records are expensive'] },
  // Home & Kitchen
  { id: 'h1', title: 'Pour-Over Coffee Maker Set', price: 40, category: 'Home', tags: ['Coffee/Tea Lover'], icon: 'fa-mug-hot', query: 'Pour-Over+Coffee+Maker+Set+Glass', pros: ['Brews exceptionally clean coffee', 'Elegant glass carafe', 'Easy to clean'], cons: ['Requires manual effort and time', 'Gooseneck kettle recommended'] },
  { id: 'h2', title: 'Enameled Cast Iron Dutch Oven', price: 80, category: 'Home', tags: ['Cooking/Baking'], icon: 'fa-fire-burner', query: 'Enameled+Cast+Iron+Dutch+Oven', pros: ['Superior heat retention', 'Versatile (stovetop to oven)', 'Lasts a lifetime'], cons: ['Very heavy', 'Enamel can chip if dropped'] },
  { id: 'h3', title: 'Smart Indoor Herb Garden', price: 100, category: 'Home', tags: ['Gardening/Plants'], icon: 'fa-seedling', query: 'Smart+Indoor+Herb+Garden+Hydroponic', pros: ['Fresh herbs year-round', 'Automated lighting and watering', 'Zero dirt/mess'], cons: ['Proprietary seed pods cost extra', 'Takes up counter space'] },
  { id: 'h4', title: 'Minimalist Ceramic Vase Set', price: 35, category: 'Home', tags: ['Interior Decor'], icon: 'fa-leaf', query: 'Minimalist+Ceramic+Vase+Set', pros: ['Modern matte finish', 'Blends with any decor style', 'Great standalone or with flowers'], cons: ['Fragile', 'Smaller than expected in photos'] },
  { id: 'h5', title: 'Temperature Control Smart Mug', price: 130, category: 'Home', tags: ['Coffee/Tea Lover', 'Tech'], icon: 'fa-mug-hot', query: 'Temperature+Control+Smart+Mug', pros: ['Keeps drink perfectly hot for hours', 'App controlled temperatures', 'Sleek design'], cons: ['Very expensive for a mug', 'Battery lasts ~80 mins off coaster'] },
  // Outdoors & Fitness
  { id: 'o1', title: 'Ultra-lightweight Camping Hammock', price: 30, category: 'Outdoors', tags: ['Camping/Hiking'], icon: 'fa-campground', query: 'Ultra-lightweight+Camping+Hammock+Straps', pros: ['Packs down incredibly small', 'Includes tree-friendly straps', 'Durable parachute nylon'], cons: ['Can be cold underneath without underquilt', 'Requires trees to set up'] },
  { id: 'o2', title: 'Smart Fitness Watch with GPS', price: 150, category: 'Outdoors', tags: ['Gym/Running'], icon: 'fa-stopwatch', query: 'Smart+Fitness+Watch+GPS+Heart+Rate', pros: ['Accurate route tracking without phone', 'Comprehensive health metrics', 'Waterproof'], cons: ['Battery drains faster on GPS', 'Screen hard to read in direct glare'] },
  { id: 'o3', title: 'Premium Non-Slip Yoga Mat', price: 65, category: 'Outdoors', tags: ['Yoga/Mindfulness'], icon: 'fa-spa', query: 'Premium+Non-Slip+Yoga+Mat+Alignment', pros: ['Exceptional grip even when sweaty', 'Helpful alignment lines', 'Eco-friendly materials'], cons: ['Heavier than standard mats', 'Strong rubber smell initially'] },
  { id: 'o4', title: 'Insulated Hydration Backpack', price: 50, category: 'Outdoors', tags: ['Camping/Hiking', 'Gym/Running'], icon: 'fa-person-hiking', query: 'Insulated+Hydration+Backpack+Water+Bladder', pros: ['Keeps water cold for hours', 'Plenty of gear pockets', 'Lightweight and breathable'], cons: ['Bladder can be tricky to clean', 'Bite valve may leak if not locked'] },
  { id: 'o5', title: 'Adjustable Dumbbell Set', price: 190, category: 'Outdoors', tags: ['Gym/Running'], icon: 'fa-dumbbell', query: 'Adjustable+Dumbbell+Set+Home+Gym', pros: ['Replaces 15 sets of weights', 'Space-saving design', 'Quick dial adjustment'], cons: ['High upfront cost', 'Bulky profile during exercises'] },
  // Creativity & Art
  { id: 'c1', title: 'Waterproof E-Reader', price: 140, category: 'Creativity', tags: ['Reading/Books'], icon: 'fa-book-open', query: 'Waterproof+E-Reader+Paperwhite', pros: ['Glare-free screen reads like paper', 'Weeks of battery life', 'Safe for pool/bath reading'], cons: ['Locked to specific ebook ecosystem', 'Black and white screen only'] },
  { id: 'c2', title: 'DIY Artisan Candle Making Kit', price: 45, category: 'Creativity', tags: ['DIY/Crafting'], icon: 'fa-paintbrush', query: 'DIY+Artisan+Candle+Making+Kit', pros: ['Everything needed in one box', 'Fun weekend activity', 'Produces high-quality soy candles'], cons: ['One-time use components', 'Requires stove/microwave use'] },
  { id: 'c3', title: 'Award-Winning Strategy Board Game', price: 55, category: 'Creativity', tags: ['Board Games'], icon: 'fa-chess-knight', query: 'Award-Winning+Strategy+Board+Game', pros: ['High replay value', 'Beautiful artwork and components', 'Engaging mechanics'], cons: ['Steep learning curve', 'Requires 1-2 hours per game'] },
  { id: 'c4', title: 'Miniature Book Nook Diorama Kit', price: 40, category: 'Creativity', tags: ['DIY/Crafting'], icon: 'fa-hammer', query: 'Miniature+Book+Nook+Diorama+Kit', pros: ['Incredibly detailed', 'Looks magical on a bookshelf', 'Relaxing assembly process'], cons: ['Requires patience and steady hands', 'Glue/batteries often not included'] },
  { id: 'c5', title: 'Premium Alcohol Markers Set', price: 80, category: 'Creativity', tags: ['DIY/Crafting'], icon: 'fa-pen-nib', query: 'Premium+Alcohol+Markers+Set+Dual+Tip', pros: ['Seamless color blending', 'Dual tips (brush and chisel)', 'Vibrant, long-lasting ink'], cons: ['Bleeds through standard paper', 'Expensive compared to water-based'] },
  // Pets
  { id: 'p1', title: 'Smart Pet Camera & Treat Dispenser', price: 120, category: 'Pets', tags: [], icon: 'fa-video', query: 'Smart+Pet+Camera+Treat+Dispenser', pros: ['Two-way audio', 'Toss treats remotely', 'HD night vision'], cons: ['Requires strong WiFi', 'Can be knocked over by large dogs'] },
  { id: 'p2', title: 'Automatic Self-Cleaning Litter Box', price: 250, category: 'Pets', tags: [], icon: 'fa-cat', query: 'Automatic+Self-Cleaning+Litter+Box', pros: ['Never scoop again', 'Odor control', 'Tracks cat usage data'], cons: ['Very expensive', 'Takes up significant space'] },
  { id: 'p3', title: 'Orthopedic Memory Foam Dog Bed', price: 75, category: 'Pets', tags: [], icon: 'fa-dog', query: 'Orthopedic+Memory+Foam+Dog+Bed', pros: ['Relieves joint pain', 'Machine washable cover', 'Waterproof liner'], cons: ['Takes 48 hours to fully expand', 'Heavy to move around'] },
  { id: 'p4', title: 'Automatic Pet Water Fountain', price: 30, category: 'Pets', tags: [], icon: 'fa-faucet-drip', query: 'Automatic+Pet+Water+Fountain+Stainless', pros: ['Encourages pets to drink more', 'Stainless steel is hygienic', 'Quiet pump'], cons: ['Requires regular filter changes', 'Needs to be cleaned weekly'] }
];

export const TRENDING_IDS = {
  'All': ['t3', 'h1', 'p1'],
  'Tech': ['t1', 't2', 't4'],
  'Pets': ['p1', 'p3', 'p4'],
  'Home': ['h3', 'h2', 'h5'],
  'Cooking': ['h2', 'h1', 'h5']
};

export const QUIZ_STEPS = [
  { id: '1a', type: 'single', title: "Who are we shopping for?", hint: "Let's start by narrowing down the relationship.", cols: 2, options: [
    { id: 'family_imm', label: 'Immediate Family', icon: 'fa-house-user' },
    { id: 'family_ext', label: 'Extended Family', icon: 'fa-users' },
    { id: 'romance', label: 'Romance / Partner', icon: 'fa-heart' },
    { id: 'social', label: 'Friends & Colleagues', icon: 'fa-user-group' }
  ]},
  { id: '1b', type: 'single', title: "Got it. Specifically, who is it?", hint: "Select the exact relationship.", cols: 3, options: {
    'family_imm': [{id:'mom', label:'Mom'}, {id:'dad', label:'Dad'}, {id:'son', label:'Son'}, {id:'daughter', label:'Daughter'}, {id:'brother', label:'Brother'}, {id:'sister', label:'Sister'}],
    'family_ext': [{id:'grandma', label:'Grandma'}, {id:'grandpa', label:'Grandpa'}, {id:'uncle', label:'Uncle'}, {id:'aunt', label:'Aunt'}, {id:'cousin', label:'Cousin'}],
    'romance': [{id:'wife', label:'Wife'}, {id:'husband', label:'Husband'}, {id:'girlfriend', label:'Girlfriend'}, {id:'boyfriend', label:'Boyfriend'}, {id:'fiance', label:'Fiancé(e)'}],
    'social': [{id:'bestfriend', label:'Best Friend'}, {id:'casualfriend', label:'Casual Friend'}, {id:'colleague', label:'Colleague'}, {id:'boss', label:'Boss'}]
  }},
  { id: '2', type: 'single', title: "What age range are they in?", hint: "This helps us filter out age-inappropriate items.", cols: 3, options: [
    { id: 'infant', label: 'Infant / Toddler', icon: 'fa-baby', sub: '0 - 4 yrs' },
    { id: 'kid', label: 'Kid', icon: 'fa-child', sub: '5 - 12 yrs' },
    { id: 'teen', label: 'Teenager', icon: 'fa-headphones-simple', sub: '13 - 17 yrs' },
    { id: 'genz', label: 'Young Adult', icon: 'fa-user', sub: '18 - 25 yrs' },
    { id: 'millennial', label: 'Adult', icon: 'fa-user-tie', sub: '26 - 45 yrs' },
    { id: 'mature', label: 'Mature Adult', icon: 'fa-briefcase', sub: '46 - 65 yrs' },
    { id: 'senior', label: 'Senior / Elder', icon: 'fa-person-cane', sub: '66+ yrs' }
  ]},
  { id: '3', type: 'single', title: "What's the occasion?", hint: "Retail context matters for the perfect gift.", cols: 3, options: [
    { id: 'xmas', label: 'Holiday / Christmas' }, { id: 'bday', label: 'Birthday' }, { id: 'mother', label: "Mother's Day" },
    { id: 'father', label: "Father's Day" }, { id: 'vday', label: "Valentine's Day" }, { id: 'anniv', label: 'Anniversary' },
    { id: 'grad', label: 'Graduation' }, { id: 'house', label: 'Housewarming' }, { id: 'just', label: 'Just Because' }
  ]},
  { id: '4', type: 'multi-groups', title: "What are their core interests?", hint: "Select all that apply to guide our AI matching engine.", groups: [
    { title: "Tech & Gadgets", tags: ['Gaming', 'Audio/Music', 'Smart Home', 'Vlogging/Photography'] },
    { title: "Home & Kitchen", tags: ['Coffee/Tea Lover', 'Cooking/Baking', 'Gardening/Plants', 'Interior Decor'] },
    { title: "Outdoors & Fitness", tags: ['Camping/Hiking', 'Gym/Running', 'Yoga/Mindfulness'] },
    { title: "Creativity & Art", tags: ['Reading/Books', 'DIY/Crafting', 'Board Games'] }
  ]},
  { id: '5', type: 'single', title: "What did you get them last time?", hint: "We'll deprioritize this category to avoid duplicates.", cols: 2, options: [
    { id: 'exclude_clothing', label: 'Clothing / Apparel', icon: 'fa-shirt' },
    { id: 'exclude_tech', label: 'Tech / Gadget', icon: 'fa-laptop' },
    { id: 'exclude_cash', label: 'Gift Card / Cash', icon: 'fa-money-bill' },
    { id: 'exclude_trip', label: 'Experience / Trip', icon: 'fa-plane' },
    { id: 'exclude_none', label: 'Nothing / First Time', icon: 'fa-gift' }
  ]},
  { id: '6', type: 'budget', title: "What's your target budget?", hint: "We'll find the best options closest to this amount." }
];

export function buildAmzUrl(query) {
  return `https://www.amazon.com/s?k=${query}&tag=${AMAZON_TAG}`;
}

export function executeAlgorithm(answers) {
  const budget = answers['6'];
  const targetTags = answers['4'];
  const excludeCat = answers['5'];

  let scored = DB.map(p => {
    let score = 100;
    if (excludeCat === 'exclude_tech' && p.category === 'Tech') score -= 50;
    let overlaps = p.tags.filter(t => targetTags.includes(t)).length;
    score += (overlaps * 15);
    let delta = Math.abs(p.price - budget);
    score -= Math.min(40, delta * 0.5);
    return { product: p, score, overlaps };
  });

  scored.sort((a, b) => b.score - a.score);

  let finalResults = [];
  let catCounts = {};
  for (let i = 0; i < scored.length; i++) {
    let item = scored[i];
    let cat = item.product.category;
    if (!catCounts[cat]) catCounts[cat] = 0;
    if (catCounts[cat] < 2) {
      finalResults.push(item);
      catCounts[cat]++;
    }
    if (finalResults.length === 5) break;
  }

  if (finalResults.length < 5) {
    let remaining = scored.filter(x => !finalResults.includes(x));
    finalResults = finalResults.concat(remaining.slice(0, 5 - finalResults.length));
  }

  return finalResults;
}
