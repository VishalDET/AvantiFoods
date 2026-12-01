import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'pulses',
    name: 'Pulses & Lentils',
    description: 'Triple-cleaned, premium-grade agricultural selections sourced from elite co-ops.',
    image: '/images/pulses_selection_1783066940167.jpg',
    iconName: 'ChefHat'
  },
  {
    id: 'whole-spices',
    name: 'Whole Spices',
    description: 'Rare botanicals hand-sorted to preserve natural volatile oils and explosive fragrance.',
    image: '/images/cardamom_pods_1783066425658.jpg',
    iconName: 'Sparkles'
  },
  {
    id: 'ground-spices',
    name: 'Ground Spices',
    description: 'Aromatic pure powders cold-milled to lock in authentic flavor intensity and rich color.',
    image: '/images/ground_spices_dish_1783066967018.jpg',
    iconName: 'Flame'
  },
  {
    id: 'rice',
    name: 'Aged Rice Collections',
    description: 'Aged up to 24 months for exceptional grain elongation, airy fluffiness, and distinct aroma.',
    image: '/images/basmati_rice_1783066413157.jpg',
    iconName: 'Wheat'
  },
  {
    id: 'flours',
    name: 'Wheat Flours',
    description: 'Traditional slow-stoneground flours, yielding superior texture and nutrient preservation.',
    image: '/images/wheat_flour_bowl_1783066982192.jpg',
    iconName: 'Nut'
  },
  {
    id: 'nuts',
    name: 'Gourmet Nuts',
    description: 'Plump, premium-grade dry fruits and kernels, slow-roasted to a perfect crunch.',
    image: '/images/premium_nuts_1783067031752.jpg',
    iconName: 'Layers'
  },
  {
    id: 'sugars',
    name: 'Natural Sugars',
    description: 'Unrefined sweetening treasures and traditional organic jaggery cooked to gold perfection.',
    image: '/images/sugar_jaggery_1783066952887.jpg',
    iconName: 'Cookie'
  },
  {
    id: 'vegetables',
    name: 'Harvest Vegetables',
    description: 'Freshly-frozen select vegetables captured at the precise moment of nutritional peak.',
    image: '/images/premium_vegetables_1783066993984.jpg',
    iconName: 'Leaf'
  },
  {
    id: 'sauces',
    name: 'Artisanal Sauces',
    description: 'Rich, savory condimental blends cooked with pure spices to define premium dining.',
    image: '/images/artisanal_sauces_1783067007480.jpg',
    iconName: 'Droplets'
  },
  {
    id: 'pickles',
    name: 'Traditional Pickles',
    description: 'Sun-matured fruits and roots steeped in spiced cold-pressed oils, rich in heritage.',
    image: '/images/traditional_pickles_1783067019643.jpg',
    iconName: 'GlassWater'
  },
  {
    id: 'saffron-honey',
    name: 'Imperial Reserve',
    description: 'Exceedingly rare medicinal Sidr honeys and ISO Grade I Super Negin Saffron.',
    image: '/images/saffron_threads_1783066400769.jpg',
    iconName: 'Crown'
  }
];

export const PRODUCTS: Product[] = [
  // PULSES
  {
    id: 'pulse-green-lentils',
    name: 'Avanti Green Lentils',
    category: 'pulses',
    description: 'A grade-A agricultural selection of premium green lentils. Handpicked for uniform sizing and exceptional cooking consistency, yielding a soft yet resilient bite with an earthy flavor.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.90,
    reviewsCount: 124,
    origin: 'Himalayan Foothills',
    features: ['Triple Cleaned & Hand Sorted', 'Premium Uniform 6mm Calibration', 'High Protein & Gluten Free', 'Moisture < 12%'],
    specs: {
      'Sieve Size': '6.0mm Uniform',
      'Purity Level': '99.8% Certified',
      'Moisture Content': '11.5%',
      'Damaged Grain': '< 0.2%',
      'Cooking Duration': '25 Minutes (unsoaked)'
    },
    image: '/images/pulse_green_lentils.png',
    pairingSuggestions: 'Perfect for gourmet protein salads, slow-simmered herbal broths, or paired with caramelized shallots and olive oil.'
  },
  {
    id: 'pulse-red-lentils',
    name: 'Avanti Red Lentils / Masoor Dal',
    category: 'pulses',
    description: 'Premium split red lentils known for rapid cooking and velvety texture. Triple-polished using zero oil to ensure pure taste, rich natural orange hue, and maximum nutrient density.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.94,
    reviewsCount: 167,
    origin: 'Madhya Pradesh Valley',
    features: ['No Artificial Oils or Coloring', 'High Dietary Fiber', 'Rich in Folic Acid', 'Quick Cooking Under 15m'],
    specs: {
      'Foreign Matter': 'Zero Detected',
      'Purity Level': '99.9% Certified',
      'Moisture Content': '10.8%',
      'Splits Percentage': '98% Minimum',
      'Cooking Duration': '15 Minutes (smooth puree)'
    },
    image: '/images/pulse_red_lentils.png',
    pairingSuggestions: 'Ideal for luxury creamy Indian Shorba soups, traditional coconut-curry dals, or folded with roasted cumin.'
  },
  {
    id: 'pulse-chana-dal',
    name: 'Avanti Chana Dal',
    category: 'pulses',
    description: 'Polished split baby chickpeas sourced from selected dry plains. Renowned for its buttery, nutty undertone, extreme high density, and smooth digestion properties.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.88,
    reviewsCount: 89,
    origin: 'Deccan Plateau',
    features: ['De-husked & Laser Sorted', 'Low Glycemic Index', 'Naturally High Mineral Content', 'Zero Artificial Glazing'],
    specs: {
      'Sieve Size': 'Laser Screened',
      'Purity Level': '99.5% Certified',
      'Moisture Content': '11.0%',
      'Broken Grains': '< 0.5%',
      'Cooking Duration': '30 Minutes'
    },
    image: '/images/pulse_chana_dal.png',
    pairingSuggestions: 'Pair with fresh bottle gourd, prepare high-grade Besan flour, or simmer with ginger-turmeric tempering.'
  },
  {
    id: 'pulse-toor-dal',
    name: 'Avanti Toor Dal',
    category: 'pulses',
    description: 'The definitive yellow split pea of high culinary dining. Un-oiled and naturally sun-dried, this selection delivers a creamy, rich yellow broth with an outstanding savory aroma.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.92,
    reviewsCount: 145,
    origin: 'Maharashtra Highland Plain',
    features: ['No Oil Polished (Oilless)', 'Generational Heirloom Seeds', 'Rich in Plant Proteins', 'Sieve Calibrated'],
    specs: {
      'Aroma Profile': 'Earthy & nutty',
      'Purity Level': '99.7% Certified',
      'Moisture Content': '11.2%',
      'De-husking Grade': 'Premium A-Class',
      'Cooking Duration': '20 Minutes in pressure cooker'
    },
    image: '/images/pulse_toor_dal.png',
    pairingSuggestions: 'Simmer with fresh curry leaves, mustard seeds, and a pinch of asafoetida for a traditional Sambhar broth.'
  },
  {
    id: 'pulse-moong-dal',
    name: 'Avanti Moong Dal',
    category: 'pulses',
    description: 'Delicate, easily digestible split yellow mung beans. Carefully processed to maintain their high-potency active enzymes, natural golden color, and sweet-herbal flavor notes.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.91,
    reviewsCount: 112,
    origin: 'Rajasthan Sandy Plains',
    features: ['Ultra-Light on Digestion', 'Rich in Antioxidants', 'Perfect for Wellness Diets', 'Triple Air-Classified'],
    specs: {
      'Sieve Size': 'Extra-fine splits',
      'Purity Level': '99.9% Certified',
      'Moisture Content': '10.5%',
      'Discolored Grains': 'Zero',
      'Cooking Duration': '12 Minutes (very fast)'
    },
    image: '/images/pulse_moong_dal.png',
    pairingSuggestions: 'Brew as an Ayurvedic detox broth (Kitchari), bake into spiced pastries, or serve with fresh cilantro.'
  },
  {
    id: 'pulse-urad-dal',
    name: 'Avanti Urad Dal',
    category: 'pulses',
    description: 'Cleaned split black gram with skins removed, revealing pearly white kernels. High in natural mucilage, making it the premier choice for achieving perfect, fluffy batters and rich texture.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.89,
    reviewsCount: 96,
    origin: 'Andhra Plain Estates',
    features: ['High Natural Viscosity', 'Excellent Fermentation Power', 'Premium Split White', 'Laser Color Sorted'],
    specs: {
      'Viscosity index': 'High-Grade Binding',
      'Purity Level': '99.6% Certified',
      'Moisture Content': '11.8%',
      'Chalky Grains': '< 1%',
      'Cooking Duration': '35 Minutes (unsoaked)'
    },
    image: '/images/pulse_urad_dal.png',
    pairingSuggestions: 'Essential for fermenting restaurant-grade Idli & Dosa batters, or simmered into iconic slow-cooked Dal Makhani.'
  },
  {
    id: 'pulse-kabuli-chickpeas',
    name: 'Avanti Kabuli Chickpeas',
    category: 'pulses',
    description: 'Large, bold 12mm white chickpeas harvested from rich loam soils. Exceptionally tender upon cooking, with a satisfyingly smooth, velvety texture and thin, non-separating skins.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.96,
    reviewsCount: 204,
    origin: 'Madhya Pradesh Black Soil',
    features: ['Jumbo 12mm Calibration', 'Butter-Soft Upon Hydration', 'Pristine White Uniform Grade', 'Excellent Expansion Ratio'],
    specs: {
      'Grain Calibration': '12.0mm minimum',
      'Hydration Expansion': '2.2x Original Volume',
      'Moisture Content': '12.0%',
      'Purity Level': '99.9% Certified',
      'Skins Thickness': 'Ultra-thin elite grade'
    },
    image: '/images/pulse_kabuli_chickpeas.png',
    pairingSuggestions: 'Ideal for crafting smooth gourmet hummus, Mediterranean braises, or spiced chickpea stews.'
  },
  {
    id: 'pulse-kidney-beans',
    name: 'Avanti Kidney Beans / Rajma',
    category: 'pulses',
    description: 'Beautiful, deep-crimson speckled kidney beans sourced from mineral-dense high fields. Retains its structural integrity under slow cooking while releasing a thick, rich flavor starch.',
    price: 0,
    unit: 'Bulk Packaging / Custom Bags',
    rating: 4.93,
    reviewsCount: 151,
    origin: 'Kashmir Highland Slopes',
    features: ['Deep Glossy Crimson Hue', 'Stays Intact (No Shell Pop)', 'High Complex Carbohydrates', 'Intense Earthy Taste'],
    specs: {
      'Variety Class': 'Chitra / Red Highland Speckled',
      'Purity Level': '99.8% Certified',
      'Moisture Content': '11.4%',
      'Starch Release Rate': 'High (Thick gravy binder)',
      'Cooking Duration': '45 Minutes (soaked)'
    },
    image: '/images/pulse_kidney_beans.png',
    pairingSuggestions: 'Simmer slowly with thick garlic-onion paste, ginger juliennes, and fresh vine tomatoes for a stellar Rajma curry.'
  },

  // RICE
  {
    id: 'rice-extra-long',
    name: 'Avanti Extra Long Basmati Rice',
    category: 'rice',
    description: 'The undisputed crown jewel of rice. Sourced from glacial, snow-fed Himalayan soils, this basmati is aged for 24 months in temperature-regulated silos. Grains expand to a stunning 20mm upon cooking without breaking.',
    price: 0,
    unit: 'Bulk Bags / Multi-wall paper bags',
    rating: 4.98,
    reviewsCount: 310,
    origin: 'Himalayan Foothills',
    features: ['Silo-Aged 24 Months', 'Average Pre-cooked Length 8.4mm', 'Non-Sticky Separate Grains', 'Intense Natural Pandan Fragrance'],
    specs: {
      'Average Grain Length': '8.45mm Pre-cooked',
      'Expansion Ratio': '2.4x Lengthwise',
      'Moisture Content': '11.1%',
      'Purity Level': '98.5% Pure Basmati Lineage',
      'Broken Percentage': '< 0.5% Certified'
    },
    image: '/images/rice_extra_long.png',
    pairingSuggestions: 'Rinse gently 3 times, soak for 45 minutes, steam with light spices, and finish with Saffron-infused warm water.'
  },
  {
    id: 'rice-golden-sella',
    name: 'Avanti Golden Sella Rice',
    category: 'rice',
    description: 'A premium parboiled basmati rice. Nutrients from the outer husk are gently pushed into the grain center through high-pressure steam, giving it a translucent golden sheen and superb resilience against overcooking.',
    price: 0,
    unit: 'Bulk Bags / Custom Packs',
    rating: 4.91,
    reviewsCount: 178,
    origin: 'Indo-Gangetic Valley',
    features: ['High Thermal Tolerance', 'Nutrient Lock Steam Process', 'Perfect for Heavy Biryanis', 'Low GI Carb Source'],
    specs: {
      'Aroma Profile': 'Toasted grain & warm honey',
      'Moisture Content': '11.8%',
      'Thermal Limit': 'Highly resistant to starches',
      'Purity Level': '99.0% Certified',
      'Color Profile': 'Vibrant Golden Translucent'
    },
    image: '/images/rice_golden_sella.png',
    pairingSuggestions: 'The absolute gold standard for slow-cooked mutton biryanis, Persian sweet rice, and festive Arabic Mandi pilafs.'
  },
  {
    id: 'rice-steam',
    name: 'Avanti Steam Basmati Rice',
    category: 'rice',
    description: 'Processed through an advanced online steaming system. The rice retains the light fluffy eating quality of aged grain but cooks in half the time, making it the preferred choice for premium restaurant operations.',
    price: 0,
    unit: 'Bulk Bags / Custom Packs',
    rating: 4.87,
    reviewsCount: 115,
    origin: 'Punjab Riverine Belt',
    features: ['Steam Par-conditioned', 'Pristine Pearl-White Finish', 'Fast Hot-Water Cooking', 'Superb Volume Yield'],
    specs: {
      'Cooked Texture': 'Light, dry, and separate',
      'Moisture Content': '12.0%',
      'Sieve Quality': 'Precision calibrated',
      'Purity Level': '99.5% Certified',
      'Broken Percentage': '< 1.0%'
    },
    image: '/images/rice_steam.png',
    pairingSuggestions: 'Perfect for fried rice, casual dining sides, and high-volume premium food services.'
  },

  // WHOLE SPICES
  {
    id: 'wspice-green-cardamom',
    name: 'Avanti 8mm Bold Green Cardamom',
    category: 'whole-spices',
    description: 'Exquisite, hand-selected cardamom pods from rain-drenched mist-covered estates. Graded to an extra-large 8mm size. Breaking a pod releases dark, volatile oil-rich seeds with an intense camphorous scent.',
    price: 0,
    unit: 'Bespoke Air-Sealed Tins',
    rating: 4.99,
    reviewsCount: 182,
    origin: 'Cardamom Hills, Kerala',
    features: ['Jumbo 8.0mm Calibrated Pods', 'Handpicked Emerald Green Shells', 'Volatile Oil Density > 4.5%', 'Sun-Dried Under Shelter'],
    specs: {
      'Pod Diameter': '8.0 - 8.5mm',
      'Volatile Oils': '4.8 mL / 100g',
      'Seed-to-Pod Ratio': '84% Minimum',
      'Moisture Content': '7.2%',
      'Color Class': 'Grade 1 Vivid Emerald'
    },
    image: '/images/cardamom_pods_1783066425658.jpg',
    pairingSuggestions: 'Crush gently. Essential for flavoring high-grade Masala Chai, saffron desserts, and slow-simmered game curries.'
  },
  {
    id: 'wspice-black-pepper',
    name: 'Avanti Tellicherry Whole Black Pepper',
    category: 'whole-spices',
    description: 'Grown on ancient vines, these black pepper cherries are left to ripen longer on the branch, turning red before being handpicked and sun-dried to a deep wrinkled black. Delivers complex citrusy warmth.',
    price: 0,
    unit: 'Bulk Bags / Spice Pouches',
    rating: 4.95,
    reviewsCount: 134,
    origin: 'Malabar Coast',
    features: ['Bold Tellicherry Calibrated', 'Extremely Rich in Piperine', 'High Citrus-Earthy Note', 'Zero Light Berries'],
    specs: {
      'Piperine Level': '5.2%',
      'Berry Diameter': '4.75mm and above',
      'Moisture Content': '9.5%',
      'Color Class': 'Rich Obsidian Black',
      'Sieve Grade': 'Tellicherry Special Extra Bold (TGSEB)'
    },
    image: '/images/wspice_black_pepper.png',
    pairingSuggestions: 'Grind freshly over prime grilled meats, incorporate into dark sauces, or steep whole in hot mulled ciders.'
  },
  {
    id: 'wspice-cloves',
    name: 'Avanti Handpicked Whole Cloves',
    category: 'whole-spices',
    description: 'Rare, sun-dried flower buds of the clove tree. Each clove is hand-inspected to ensure it retains its full, oil-rich round crown (head), indicating maximum eugenol content and warm spicy flavor.',
    price: 0,
    unit: 'Spice Pouches / Tins',
    rating: 4.93,
    reviewsCount: 98,
    origin: 'Zanzibar Island',
    features: ['100% Crown Intact Cloves', 'High Eugenol Oil Concentration', 'Zero Stems or Foreign Wood', 'Intense Warm Sweet Scent'],
    specs: {
      'Eugenol Content': '18.5% (Extremely high)',
      'Broken buds percentage': '< 1.5%',
      'Moisture Content': '8.0%',
      'Skins Grade': 'A-Grade Calibrated',
      'Purity Level': '99.9% Certified'
    },
    image: '/images/wspice_cloves.png',
    pairingSuggestions: 'Poke into slow-roasted fruits, simmer in festive wine infusions, or use to temper aromatic rice.'
  },

  // GROUND SPICES
  {
    id: 'gspice-turmeric',
    name: 'Avanti High-Curcumin Turmeric Powder',
    category: 'ground-spices',
    description: 'An outstanding golden turmeric milled from select fingers. Features an exceptionally high natural Curcumin level of over 5.5%, giving it an intense marigold-yellow color and superior wellness benefits.',
    price: 0,
    unit: 'Aroma-Locked Sealed Pouches',
    rating: 4.97,
    reviewsCount: 215,
    origin: 'Salem Highland Farms',
    features: ['Active Curcumin > 5.5%', 'Slow Cold-Milling Process', 'Strictly Lead-Free Certified', 'Deep Warm Marigold Hue'],
    specs: {
      'Curcumin Content': '5.7% (Lab Certified)',
      'Moisture Content': '6.8%',
      'Sieve Fineness': '100 Mesh Screened',
      'Solvent Residues': 'None Detected',
      'Adulteration Test': '100% Pure Rhizome Only'
    },
    image: '/images/gspice_turmeric.png',
    pairingSuggestions: 'Whisk into organic golden milks, blend into warm roasted root vegetables, or use as a colorful base for curry pastes.'
  },
  {
    id: 'gspice-chilli',
    name: 'Avanti Stemless Red Chilli Powder',
    category: 'ground-spices',
    description: 'Crafted from premium stemless red chillies. Slow-milled at low temperatures to prevent oil evaporation, yielding a beautiful natural crimson powder with a perfect, vibrant balance of heat and sweetness.',
    price: 0,
    unit: 'Aroma-Locked Sealed Pouches',
    rating: 4.92,
    reviewsCount: 162,
    origin: 'Guntur Dry plains',
    features: ['Stemless (Gives Clean Finish)', 'Zero Added Oil or Color', 'Aromatic Capsaicin Retained', 'Mild-to-Hot Calibrated'],
    specs: {
      'Scoville Heat Units': '22,000 SHU (Vibrant Heat)',
      'Moisture Content': '7.0%',
      'Sieve Fineness': '90 Mesh',
      'Aflatoxin Level': 'Zero Detected',
      'Oil Enrichment': 'None (All natural fruit oils)'
    },
    image: '/images/gspice_chilli.png',
    pairingSuggestions: 'Ideal for tempering hot curries, rubbing over plant proteins before roasting, or adding color to marinades.'
  },

  // FLOURS
  {
    id: 'flour-chakki',
    name: 'Avanti Premium Chakki Atta',
    category: 'flours',
    description: 'Authentic stoneground whole wheat flour. Milled slowly using heavy emery stones to keep the temperature low, which preserves the valuable wheat germ and keeps roti and chapati incredibly soft for 24 hours.',
    price: 0,
    unit: 'Heavy-Duty Multi-wall Bags',
    rating: 4.96,
    reviewsCount: 245,
    origin: 'Malwa Sharbati Fields',
    features: ['100% Stoneground Whole Wheat', 'Keeps Rotis Soft For 24h', 'High Natural Bran & Germ', 'Zero Maida Blending'],
    specs: {
      'Gluten Strength': 'Wet Gluten > 28%',
      'Moisture Content': '11.2%',
      'Ash Content': '1.1% (Full fiber)',
      'Fiber Level': '12.5g per 100g',
      'Sieve Mesh': 'Semi-coarse (Chakki grade)'
    },
    image: '/images/flour_chakki.png',
    pairingSuggestions: 'Knead with warm water and a splash of ghee to make fluffy rotis, buttery parathas, or rustic flatbreads.'
  },
  {
    id: 'flour-besan',
    name: 'Avanti Besan / Gram Flour',
    category: 'flours',
    description: 'Super-fine gram flour ground exclusively from de-husked, premium baby chickpeas. Possesses a beautiful pale yellow color, exceptional binding capabilities, and a nutty toasted aroma.',
    price: 0,
    unit: 'Aroma-Locked Sealed Bags',
    rating: 4.91,
    reviewsCount: 120,
    origin: 'Deccan Plateau',
    features: ['100% Pure Bengal Gram', 'Super-fine Sifted Mesh', 'High Natural Binding Strength', 'Rich in Vegetable Proteins'],
    specs: {
      'Gluten Content': '0% (Naturally Gluten-Free)',
      'Moisture Content': '9.8%',
      'Protein Content': '22.0%',
      'Sieve Fineness': '120 Mesh Ultra-Fine',
      'Purity Level': '100% Chickpea Rhizome'
    },
    image: '/images/flour_besan.png',
    pairingSuggestions: 'Essential for making crispy light batters, baking vegan gluten-free quiches, or making sweet chickpea fudge.'
  },

  // NUTS
  {
    id: 'nut-almonds',
    name: 'Avanti Jumbo California Almonds',
    category: 'nuts',
    description: 'Crisp, sweet jumbo Nonpareil almonds. Hand-sorted to ensure zero chipped skins or bitter nuts. Naturally slow-dried to lock in essential skin oils, vitamin E, and a buttery satisfying crunch.',
    price: 0,
    unit: 'Nitrogen-Flushed Pouch / Tins',
    rating: 4.94,
    reviewsCount: 167,
    origin: 'San Joaquin Valley',
    features: ['Nonpareil Supreme 18/20 Size', 'Raw & Unpasteurized Style', 'Zero Damaged Skins', 'Extremely Rich in Vitamin E'],
    specs: {
      'Calibration': '18/20 Count per Ounce',
      'Bitter Nuts Rate': 'Zero',
      'Moisture Content': '5.5%',
      'Aflatoxin Level': 'Zero Detected',
      'Packaging': 'Nitrogen Flushed for Long Shelf Life'
    },
    image: '/images/premium_nuts_1783067031752.jpg',
    pairingSuggestions: 'Soak overnight in warm water to peel skins, shred over morning bowls, or bake into premium almond tarts.'
  },
  {
    id: 'nut-cashews',
    name: 'Avanti Jumbo Cashews W180',
    category: 'nuts',
    description: 'The highest caliber of cashews, graded W180 "King of Cashews." Huge, curved, whole kernels with a beautiful cream color and a rich, sweet, buttery consistency that melts in the mouth.',
    price: 0,
    unit: 'Vacuum Packed Metal Tins',
    rating: 4.98,
    reviewsCount: 184,
    origin: 'Western Ghats Estates',
    features: ['W180 King Size (Largest)', 'Uniform Pale Ivory Color', 'Extremely Buttery & Sweet', 'Zero Specked or Split Nuts'],
    specs: {
      'Cashew Grade': 'White Whole 180 (W180)',
      'Kernel Count': '170-180 per Pound',
      'Moisture Content': '4.8%',
      'Free Fatty Acids': '< 0.1%',
      'Broken Percentage': '0.0% (Guaranteed whole)'
    },
    image: '/images/premium_nuts_1783067031752.jpg',
    pairingSuggestions: 'Toast lightly with sea salt and rosemary, blend into vegan cream sauces, or serve alongside premium dry fruits.'
  },

  // SUGARS
  {
    id: 'sugar-gur',
    name: 'Avanti Artisanal Gur / Jaggery Blocks',
    category: 'sugars',
    description: 'Unrefined, chemical-free cane sugar block. Hand-boiled in large iron pans using raw sugarcane juice, letting the natural molasses solidify into deep gold, mineral-rich blocks.',
    price: 0,
    unit: 'Traditional Craft Jars',
    rating: 4.95,
    reviewsCount: 112,
    origin: 'Meerut Sugarcane Belt',
    features: ['No Sulphur or Bleaching', 'Boiled in Traditional Iron Pans', 'Rich in Iron and Potassium', 'Deep Amber Caramel Flavor'],
    specs: {
      'Sulphur Content': 'Zero (Pure Jaggery)',
      'Moisture Content': '8.2%',
      'Molasses Density': 'High (Full Mineral Profile)',
      'Sucrose Level': '85% Minimum',
      'Purity Level': 'Filtered 3 Times'
    },
    image: '/images/sugar_jaggery_1783066952887.jpg',
    pairingSuggestions: 'Shave over warm wheat rotis, dissolve into ginger herbal decoctions, or bake into rustic gingerbread.'
  },
  {
    id: 'sugar-shakkar',
    name: 'Avanti Shakkar / Jaggery Powder',
    category: 'sugars',
    description: 'Beautiful, dry, golden granulated jaggery powder. Offering the full mineral health benefits of unrefined cane sugar in an easily spoonable, dissolvable form for coffee, tea, and baking.',
    price: 0,
    unit: 'Eco Kraft Resealable Pouches',
    rating: 4.91,
    reviewsCount: 88,
    origin: 'Uttar Pradesh organic Basin',
    features: ['Granulated Spoonable Jaggery', '100% Organic certified cane', 'Easily Dissolves in hot liquids', 'No Chemical Additives'],
    specs: {
      'Grain Calibration': '0.8mm - 1.2mm Granules',
      'Moisture Content': '5.0%',
      'Iron Composition': 'Rich dietary plant-iron',
      'Ash Value': '1.5%',
      'Solubility Grade': 'Rapid Hot Hydration'
    },
    image: '/images/sugar_jaggery_1783066952887.jpg',
    pairingSuggestions: 'The ultimate healthy substitute for white sugar in morning espressos, oatmeals, and fruit cobblers.'
  },

  // VEGETABLES
  {
    id: 'veg-okra',
    name: 'Avanti Harvest Okra / Bhindi',
    category: 'vegetables',
    description: 'Tender, young, pencil-thin okra pods. Harvested at dawn, immediately sliced, and blast-frozen at -40°C to lock in their vibrant green color, crisp texture, and dietary fiber without any slime development.',
    price: 0,
    unit: 'IQF Blast-Frozen Sealed Bags',
    rating: 4.92,
    reviewsCount: 156,
    origin: 'Gujarat Green Belts',
    features: ['IQF Sliced & Blast Frozen', 'Pod Length Under 10cm', 'Zero Fibrous Wood Grains', 'Perfect Vivid Green Color'],
    specs: {
      'Freezing Tech': 'Individual Quick Frozen (IQF)',
      'Core Temperature': '-18°C Stable',
      'Pest Inspection': 'Laser Inspected',
      'Skins Quality': 'Tender skin (Zero hard wood)',
      'Storage Duration': '18 Months shelf life'
    },
    image: '/images/premium_vegetables_1783066993984.jpg',
    pairingSuggestions: 'Pan-sear with high heat, toss with turmeric and dry mango powder, or bake into crispy baked bhindi chips.'
  },
  {
    id: 'veg-peas',
    name: 'Avanti Harvest Sweet Green Peas',
    category: 'vegetables',
    description: 'Exceedingly sweet, plump green peas. Harvested at the absolute peak of sugar development and flash-frozen within 2 hours of podding, keeping them plump, sweet, and bright emerald.',
    price: 0,
    unit: 'IQF Blast-Frozen Sealed Bags',
    rating: 4.96,
    reviewsCount: 198,
    origin: 'Tarai Plain Foothills',
    features: ['Flash-Frozen Within 2h of Harvest', 'Ultra-Sweet Tender Grade', 'No Added Sugars or Salt', 'Uniform 8.5mm Calibrated'],
    specs: {
      'Calibration Size': '8.2mm - 9.0mm',
      'Natural Sugar index': 'High (Peaked Ripeness)',
      'Freezing Tech': 'IQF Nitrogen Tunnel',
      'Damaged Grains': '< 0.1%',
      'Texture Rating': 'Soft-skin pop'
    },
    image: '/images/premium_vegetables_1783066993984.jpg',
    pairingSuggestions: 'Incorporate into luxury basmati pulaos, mash with mint for premium purees, or stir into rich paneer curries.'
  },

  // SAUCES
  {
    id: 'sauce-tamarind',
    name: 'Avanti Artisanal Tamarind Sauce',
    category: 'sauces',
    description: 'A rich, dark, glossy dipping sauce. Crafted from concentrated organic tamarind pulp, slow-simmered with crushed cloves and our unrefined jaggery to produce an incredible sweet-sour finish.',
    price: 0,
    unit: 'Premium Glass Cruets',
    rating: 4.95,
    reviewsCount: 142,
    origin: 'Southern Orchards',
    features: ['Concentrated Organic Pulp', 'Sweetened with Raw Jaggery', 'No Artificial Thickening Starch', 'Rich Tangy Glossy Finish'],
    specs: {
      'Viscosity Class': 'Glossy Spreadable Paste',
      'Tamarind Concentration': '45% Minimum',
      'Acidity Index': 'Natural Fruit Malic Acid',
      'Preservatives': 'Zero Chemical',
      'Packaging': 'Sanitized UV-Blocked Glass Bottles'
    },
    image: '/images/artisanal_sauces_1783067007480.jpg',
    pairingSuggestions: 'The ultimate luxury glaze for roasted poultry, dipping sauce for crispy fritters, or folded into warm reduction sauces.'
  },

  // PICKLES
  {
    id: 'pickle-mango',
    name: 'Avanti Sun-Cured Mango Pickle',
    category: 'pickles',
    description: 'Authentic heirloom mango pickle. Green "Ramkela" mango slices are sun-matured in stone jars, spiced with freshly crushed fenugreek, fennel, and yellow mustard seeds, and submerged in pure cold-pressed mustard oil.',
    price: 0,
    unit: 'Traditional Stone-style Glass Jars',
    rating: 4.99,
    reviewsCount: 220,
    origin: 'Varanasi Orchards',
    features: ['Ramkela Green Mango Slices', 'Submerged in Cold-Pressed Mustard Oil', 'Slowly Sun-Cured for 40 Days', 'Intense Mustard-Fennel Aroma'],
    specs: {
      'Oil Base': '100% Cold-Pressed Mustard Oil',
      'Sun-Curing Period': '42 Days exactly',
      'Acidity Regulator': 'Natural green mango peel',
      'Water Activity': 'Extremely Low (Long-storing)',
      'Salt Concentration': 'Traditional preservation limit'
    },
    image: '/images/traditional_pickles_1783067019643.jpg',
    pairingSuggestions: 'Serve as an intense spicy condiment alongside flatbreads, warm lentils, or cold roasted meats.'
  },

  // IMPERIAL RESERVE (SAFFRON & HONEY)
  {
    id: 'saffron-super-negin',
    name: 'Avanti Super Negin Saffron',
    category: 'saffron-honey',
    description: 'The absolute pinnacle of spice cultivation. Features all-red, long-stem filaments with zero yellow styles. Rich, robust, and highly aromatic, this batch represents the top 1% of the annual harvest, verified by independent lab testing for maximum crocin levels.',
    price: 0,
    unit: 'Luxury Glass Jar with Sealed Wax',
    rating: 4.99,
    reviewsCount: 148,
    origin: 'Herat High Valleys',
    features: ['Grade ISO 3632 Category I', 'Crocin Level > 270', '100% Traceable', 'Hand-harvested at Dawn'],
    specs: {
      'Coloring Strength (Crocin)': '272 USP',
      'Bitterness (Picrocrocin)': '92 USP',
      'Aroma (Safranal)': '38 USP',
      'Moisture Content': '4.8%',
      'Sieve Size': 'Super-Negin Long Filaments'
    },
    image: '/images/saffron_threads_1783066400769.jpg',
    pairingSuggestions: 'Steep in warm water (80°C) for 20 minutes before folding into luxury Basmati Rice or blending into Panna Cotta.'
  },
  {
    id: 'honeys-royal-sidr',
    name: 'Avanti Royal Monofloral Sidr Honey',
    category: 'saffron-honey',
    description: 'Rare monofloral honey harvested from the nectar of wild Sidr trees in deep, remote valleys. Revered for its potent antibacterial and therapeutic properties, Sidr Honey has a thick, velvety consistency, a deep amber-red color, and an outstanding floral-herbal sweetness.',
    price: 0,
    unit: 'UV Protected Violet Glass Jar',
    rating: 4.99,
    reviewsCount: 220,
    origin: 'Wadi Doan Valley',
    features: ['100% Monofloral Sidr Nectar', 'Raw Unfiltered & Unheated', 'High MGO-Equivalent Bioactivity', 'Ultra-Rare Limited Production'],
    specs: {
      'Monofloral Purity': '94.2% Sidr Tree Nectar (Ziziphus spina-christi)',
      'Water Content': '< 16.5% (Extremely dense)',
      'Active Enzymes': 'Highly active amylase & glucose oxidase',
      'Color Scale': 'Deep Amber Red (> 110mm Pfund)',
      'Packaging': 'Vapor-Sealed UV Protected Violet Glass Jar'
    },
    image: '/images/sidr_honey_1783066438076.jpg',
    pairingSuggestions: 'Take one teaspoon raw on an empty stomach daily for immunity, or drizzle over warm crepes and fresh ricotta.'
  }
];

export const STORIES = [
  {
    year: '1988',
    title: 'The Search for Purity',
    description: 'Our founders embarked on a global journey to seek out the purest agricultural valleys, establishing strict sourcing guidelines directly with generational farming families.'
  },
  {
    year: '1998',
    title: 'Precision Quality Lab',
    description: 'We established one of the first dedicated private testing labs in cooperation with international standardizers, ensuring every single crop exceeds global purity guidelines.'
  },
  {
    year: '2010',
    title: 'Sustainable Cooperatives',
    description: 'Avanti pioneered high-altitude agricultural cooperatives, guaranteeing fair pricing and sustainable organic farming practices for generational farmers.'
  },
  {
    year: '2024',
    title: 'The Showroom Experience',
    description: 'Launching our digital showcase, we make it effortless for elite restaurant chains, boutique grocers, and international distributors to explore and secure premium harvests.'
  }
];

export const TESTIMONIALS = [
  {
    quote: "Avanti Foods' premium agricultural products are the finest we have sourced. The consistency of grains, moisture levels, and pure aroma have elevated our supply chain across Europe.",
    author: "Dominic Fontaine",
    title: "Global Procurement Director, Gastronomique Imports",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Finding bulk supplies that maintain pristine lab certifications for every batch is extremely rare. Avanti's detailed specifications sheets and prompt samples are exceptional.",
    author: "Elena Rostov",
    title: "Head of QA, Fine Staple Foods Co.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  }
];
