import { Category, Product } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'spices-seasonings',
    name: 'Spices & Seasonings',
    description: '30 product lines including whole spices, ground spices, crushed chillies and food-grade seasonings.',
    image: '/images/ground_spices_dish_1783066967018.jpg',
    iconName: 'Flame'
  },
  {
    id: 'pulses-lentils',
    name: 'Pulses & Lentils',
    description: '26 product lines including whole and split lentils, chickpeas, beans and peas.',
    image: '/images/pulses_selection_1783066940167.jpg',
    iconName: 'ChefHat'
  },
  {
    id: 'rice',
    name: 'Rice',
    description: '16 product lines including basmati, jasmine, sushi, easycook, KDM and ST25 rice.',
    image: '/images/basmati_rice_1783066413157.jpg',
    iconName: 'Wheat'
  },
  {
    id: 'flour-milling',
    name: 'Flour & Milling',
    description: '4 product lines including barley flour, chakki atta and oat flour.',
    image: '/images/wheat_flour_bowl_1783066982192.jpg',
    iconName: 'Nut'
  },
  {
    id: 'grains-cereals',
    name: 'Grains & Cereals',
    description: '8 product lines including barley, oats, quinoa and whole wheat.',
    image: '/images/rice_extra_long.png',
    iconName: 'Layers'
  },
  {
    id: 'nuts-seeds-dried-fruit',
    name: 'Nuts, Seeds & Dried Fruit',
    description: '12 product lines including cashew nuts, walnuts, raisins, linseed, sesame and sunflower.',
    image: '/images/premium_nuts_1783067031752.jpg',
    iconName: 'Sparkles'
  },
  {
    id: 'other-ingredients',
    name: 'Other Ingredients',
    description: '1 product line: Soya Chunks for vegetarian and plant-based food applications.',
    image: '/images/natural_tones_hero_banner_1783066384596.jpg',
    iconName: 'Compass'
  }
];

const PACK_ON_REQUEST = 'Bulk & trade pack options (on request)';

function makeProduct(
  id: string,
  name: string,
  category: string,
  description: string,
  image: string,
  unit: string = PACK_ON_REQUEST
): Product {
  return {
    id,
    name,
    category,
    description,
    price: 0,
    unit,
    rating: 0,
    reviewsCount: 0,
    origin: '',
    features: [],
    specs: {},
    image,
    pairingSuggestions: ''
  };
}

export const PRODUCTS: Product[] = [
  // ================= SPICES & SEASONINGS (30) =================
  makeProduct('spice-ajwain', 'Ajwain', 'spices-seasonings', 'Whole ajwain seeds, valued for their distinctive aromatic, slightly peppery flavour.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-black-pepper-ground', 'Black Pepper – Ground', 'spices-seasonings', 'Ground black pepper for seasoning, spice blends and food manufacturing.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-black-pepper-whole', 'Black Pepper – Whole', 'spices-seasonings', 'Whole black peppercorns for grinding, seasoning and spice processing.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-chilli-powder', 'Chilli Powder', 'spices-seasonings', 'Ground chilli powder for seasoning, sauces, marinades and food manufacturing.', '/images/gspice_chilli.png'),
  makeProduct('spice-cloves', 'Cloves', 'spices-seasonings', 'Whole dried cloves for culinary use, spice blends and processing.', '/images/wspice_cloves.png'),
  makeProduct('spice-coriander-powder-indian', 'Coriander Powder – Indian', 'spices-seasonings', 'Ground coriander with a characteristic warm, citrus-like aroma for cooking and food production.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-fenugreek-powder', 'Fenugreek Powder', 'spices-seasonings', 'Ground fenugreek for spice blends, seasoning and food manufacturing.', '/images/gspice_turmeric.png'),
  makeProduct('spice-green-cardamom', 'Green Cardamom', 'spices-seasonings', 'Aromatic green cardamom pods for culinary use, spice blends and processing.', '/images/cardamom_pods_1783066425658.jpg'),
  makeProduct('spice-kashmiri-chilli-powder', 'Kashmiri Chilli Powder', 'spices-seasonings', 'Kashmiri-style chilli powder, commonly selected for its red colour and milder heat profile.', '/images/gspice_chilli.png'),
  makeProduct('spice-mild-chilli-powder', 'Mild Chilli Powder', 'spices-seasonings', 'Mild-heat chilli powder for seasoning, sauces and food manufacturing.', '/images/gspice_chilli.png'),
  makeProduct('spice-chilli-crushed-chinese', 'Chilli Crushed – Chinese', 'spices-seasonings', 'Crushed chilli for seasoning, toppings, sauces and food manufacturing.', '/images/gspice_chilli.png'),
  makeProduct('spice-chilli-crushed-indian', 'Chilli Crushed – Indian', 'spices-seasonings', 'Crushed chilli for seasoning, toppings, sauces and food manufacturing.', '/images/gspice_chilli.png'),
  makeProduct('spice-citric-acid', 'Citric Acid', 'spices-seasonings', 'Food-grade citric acid for use as an acidity regulator in suitable food applications.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-coriander-seeds', 'Coriander Seeds', 'spices-seasonings', 'Whole coriander seeds for grinding, spice blends and food manufacturing.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-coriander-split', 'Coriander Split', 'spices-seasonings', 'Split coriander seeds for spice processing, blending and culinary applications.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-cumin-powder', 'Cumin Powder', 'spices-seasonings', 'Ground cumin for seasoning, spice blends and food manufacturing.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-turmeric-whole', 'Turmeric – Whole', 'spices-seasonings', 'Whole dried turmeric fingers or bulbs for grinding and processing.', '/images/gspice_turmeric.png'),
  makeProduct('spice-cumin-seeds', 'Cumin Seeds', 'spices-seasonings', 'Whole cumin seeds for culinary use, spice blends and food manufacturing.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-fennel-seeds', 'Fennel Seeds', 'spices-seasonings', 'Whole fennel seeds for culinary use, spice blends and food manufacturing.', '/images/cardamom_pods_1783066425658.jpg'),
  makeProduct('spice-fenugreek-seeds', 'Fenugreek Seeds', 'spices-seasonings', 'Whole fenugreek seeds for spice blends, pickles and food manufacturing.', '/images/wspice_cloves.png'),
  makeProduct('spice-black-mustard-seeds', 'Black Mustard Seeds', 'spices-seasonings', 'Whole black mustard seeds for pickling, seasoning and food manufacturing.', '/images/wspice_black_pepper.png'),
  makeProduct('spice-yellow-mustard-seeds', 'Yellow Mustard Seeds', 'spices-seasonings', 'Whole yellow mustard seeds for condiments, pickling and food manufacturing.', '/images/gspice_turmeric.png'),
  makeProduct('spice-onion-powder', 'Onion Powder', 'spices-seasonings', 'Dehydrated onion powder for seasoning, sauces, soups and food manufacturing.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-paprika-100-asta', 'Paprika – 100 ASTA', 'spices-seasonings', 'Paprika powder specified at 100 ASTA colour value for seasoning and food manufacturing.', '/images/gspice_chilli.png'),
  makeProduct('spice-salt-pdv', 'Salt – PDV', 'spices-seasonings', 'Salt listed as PDV salt for food processing and seasoning applications.', '/images/ground_spices_dish_1783066967018.jpg'),
  makeProduct('spice-sodium-bicarbonate', 'Sodium Bicarbonate', 'spices-seasonings', 'Sodium bicarbonate for suitable food processing and baking applications.', '/images/flour_chakki.png'),
  makeProduct('spice-star-anise', 'Star Anise', 'spices-seasonings', 'Whole star anise for culinary use, spice blends and food manufacturing.', '/images/wspice_cloves.png'),
  makeProduct('spice-turmeric-powder', 'Turmeric Powder', 'spices-seasonings', 'Ground turmeric for seasoning, spice blends and food manufacturing.', '/images/gspice_turmeric.png'),
  makeProduct('spice-cardamom-green', 'Cardamom – Green', 'spices-seasonings', 'Aromatic green cardamom pods for culinary use, spice blends and processing.', '/images/cardamom_pods_1783066425658.jpg'),
  makeProduct('spice-cardamom-black', 'Cardamom – Black', 'spices-seasonings', 'Whole black cardamom pods for savoury cooking, spice blends and food manufacturing.', '/images/wspice_cloves.png'),

  // ================= PULSES & LENTILS (26) =================
  makeProduct('pulse-black-eyed-beans', 'Black-Eyed Beans', 'pulses-lentils', 'Black-eyed beans, suitable for cooking, foodservice and ingredient applications.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('pulse-chana-dal', 'Chana Dal', 'pulses-lentils', 'Split, hulled chickpeas commonly used in dals, soups, snacks and savoury dishes.', '/images/pulse_chana_dal.png'),
  makeProduct('pulse-brown-lentils', 'Brown Lentils', 'pulses-lentils', 'Brown lentils for soups, stews, salads and food manufacturing.', '/images/pulse_green_lentils.png'),
  makeProduct('pulse-chickpeas-7mm', 'Chickpeas – 7mm', 'pulses-lentils', 'Chickpeas selected to a stated 7mm size grade for cooking and ingredient applications.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('pulse-chickpeas-8mm', 'Chickpeas – 8mm', 'pulses-lentils', 'Chickpeas selected to a stated 8mm size grade for cooking and ingredient applications.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('pulse-chickpeas-9mm', 'Chickpeas – 9mm', 'pulses-lentils', 'Chickpeas selected to a stated 9mm size grade for cooking and ingredient applications.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('pulse-green-moong-whole', 'Green Moong – Whole', 'pulses-lentils', 'Whole green mung beans for dals, soups, sprouting and food manufacturing.', '/images/pulse_moong_dal.png'),
  makeProduct('pulse-masoor-gota', 'Masoor Gota', 'pulses-lentils', 'Whole red lentils (gota) for cooking and pulse processing.', '/images/pulse_red_lentils.png'),
  makeProduct('pulse-masoor-whole', 'Masoor – Whole', 'pulses-lentils', 'Whole masoor lentils for soups, stews, dals and food manufacturing.', '/images/pulse_red_lentils.png'),
  makeProduct('pulse-moth-whole', 'Moth – Whole', 'pulses-lentils', 'Whole moth beans for traditional dishes, pulse mixes and foodservice.', '/images/pulse_kidney_beans.png'),
  makeProduct('pulse-red-lentils-masoor-split', 'Red Lentils – Masoor Split', 'pulses-lentils', 'Split red lentils that cook quickly and are widely used in dals, soups and prepared foods.', '/images/pulse_red_lentils.png'),
  makeProduct('pulse-dark-red-kidney-beans', 'Dark Red Kidney Beans', 'pulses-lentils', 'Dark red kidney beans for cooking, canning, foodservice and ingredient use.', '/images/pulse_kidney_beans.png'),
  makeProduct('pulse-green-moong-split', 'Green Moong – Split', 'pulses-lentils', 'Split mung beans for dals, soups, batters and food manufacturing.', '/images/pulse_moong_dal.png'),
  makeProduct('pulse-green-split-peas', 'Green Split Peas', 'pulses-lentils', 'Green split peas for soups, purees, dals and food manufacturing.', '/images/pulse_green_lentils.png'),
  makeProduct('pulse-large-green-lentils', 'Large Green Lentils', 'pulses-lentils', 'Large-grade green lentils for cooking, salads, soups and food manufacturing.', '/images/pulse_green_lentils.png'),
  makeProduct('pulse-marrowfat-peas', 'Marrowfat Peas', 'pulses-lentils', 'Marrowfat peas for processing, foodservice and traditional food applications.', '/images/pulse_green_lentils.png'),
  makeProduct('pulse-split-faba-beans', 'Split Faba Beans', 'pulses-lentils', 'Split faba beans for soups, foodservice and ingredient processing.', '/images/pulse_chana_dal.png'),
  makeProduct('pulse-toor-dal-oily', 'Toor Dal – Oily', 'pulses-lentils', 'Split pigeon peas listed as oily toor dal for traditional dals and foodservice.', '/images/pulse_toor_dal.png'),
  makeProduct('pulse-urad-dal-split', 'Urad Dal – Split', 'pulses-lentils', 'Split urad (black gram) for dals, batters and food manufacturing.', '/images/pulse_urad_dal.png'),
  makeProduct('pulse-urad-gota', 'Urad Gota', 'pulses-lentils', 'Whole urad (black gram) for dals, batters and food manufacturing.', '/images/pulse_urad_dal.png'),
  makeProduct('pulse-urad-whole', 'Urad – Whole', 'pulses-lentils', 'Whole urad (black gram) for cooking, batters and food manufacturing.', '/images/pulse_urad_dal.png'),
  makeProduct('pulse-whole-faba-beans', 'Whole Faba Beans', 'pulses-lentils', 'Whole faba beans for foodservice, processing and ingredient applications.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('pulse-whole-green-peas', 'Whole Green Peas', 'pulses-lentils', 'Whole dried green peas for cooking, processing and foodservice.', '/images/pulse_green_lentils.png'),
  makeProduct('pulse-whole-yellow-peas', 'Whole Yellow Peas', 'pulses-lentils', 'Whole dried yellow peas for foodservice, processing and ingredient applications.', '/images/pulse_toor_dal.png'),
  makeProduct('pulse-yellow-moong-dal', 'Yellow Moong Dal', 'pulses-lentils', 'Split yellow mung beans for dals, soups, batters and food manufacturing.', '/images/pulse_moong_dal.png'),
  makeProduct('pulse-yellow-split-peas', 'Yellow Split Peas', 'pulses-lentils', 'Split yellow peas for soups, purees, dals and food manufacturing.', '/images/pulse_chana_dal.png'),

  // ================= RICE (16) =================
  makeProduct('rice-jasmine-20x1kg', 'Jasmine Rice – 20 x 1kg', 'rice', 'Fragrant jasmine-style rice in retail-ready 1kg packs.', '/images/rice_steam.png', '20 x 1kg'),
  makeProduct('rice-jasmine-4x5kg', 'Jasmine Rice – 4 x 5kg', 'rice', 'Fragrant jasmine-style rice in 5kg packs for retail or foodservice.', '/images/rice_steam.png', '4 x 5kg'),
  makeProduct('rice-sushi-20x1kg', 'Sushi Rice – 20 x 1kg', 'rice', 'Rice intended for sushi and other dishes requiring a cohesive cooked texture.', '/images/rice_steam.png', '20 x 1kg'),
  makeProduct('rice-sushi-4x15g', 'Sushi Rice – 4 x 15g', 'rice', 'Rice listed as sushi rice; pack format is reproduced as supplied and needs checking.', '/images/rice_steam.png', '4 x 15g (to confirm)'),
  makeProduct('rice-basmati-retop-10kg', 'Basmati Rice – Sella Steam, Retop – 10kg', 'rice', 'Steam-processed sella basmati rice under the Retop product name.', '/images/rice_golden_sella.png', '10kg'),
  makeProduct('rice-basmati-retop-1kg', 'Basmati Rice – Sella Steam, Retop – 1kg', 'rice', 'Steam-processed sella basmati rice under the Retop product name.', '/images/rice_golden_sella.png', '1kg'),
  makeProduct('rice-basmati-retop-20kg', 'Basmati Rice – Sella Steam, Retop – 20kg', 'rice', 'Steam-processed sella basmati rice under the Retop product name.', '/images/rice_golden_sella.png', '20kg'),
  makeProduct('rice-basmati-retop-5kg', 'Basmati Rice – Sella Steam, Retop – 5kg', 'rice', 'Steam-processed sella basmati rice under the Retop product name.', '/images/rice_golden_sella.png', '5kg'),
  makeProduct('rice-basmati-sanjeevani-10kg', 'Basmati Rice – Sella Steam, Sanjeevani – 10kg', 'rice', 'Steam-processed sella basmati rice under the Sanjeevani product name.', '/images/rice_extra_long.png', '10kg'),
  makeProduct('rice-basmati-sanjeevani-20kg', 'Basmati Rice – Sella Steam, Sanjeevani – 20kg', 'rice', 'Steam-processed sella basmati rice under the Sanjeevani product name.', '/images/rice_extra_long.png', '20kg'),
  makeProduct('rice-easycook-20x1kg', 'Easycook Rice – 20 x 1kg', 'rice', 'Easycook rice in retail-ready 1kg packs.', '/images/rice_golden_sella.png', '20 x 1kg'),
  makeProduct('rice-easycook-4x5kg', 'Easycook Rice – 4 x 5kg', 'rice', 'Easycook rice in 5kg packs for retail or foodservice.', '/images/rice_golden_sella.png', '4 x 5kg'),
  makeProduct('rice-kdm-20x1kg', 'KDM Rice – 20 x 1kg', 'rice', 'Rice listed under the KDM product name in retail-ready 1kg packs.', '/images/rice_extra_long.png', '20 x 1kg'),
  makeProduct('rice-kdm-4x5kg', 'KDM Rice – 4 x 5kg', 'rice', 'Rice listed under the KDM product name in 5kg packs.', '/images/rice_extra_long.png', '4 x 5kg'),
  makeProduct('rice-st25-20x1kg', 'ST25 Rice – 20 x 1kg', 'rice', 'ST25 rice in retail-ready 1kg packs.', '/images/basmati_rice_1783066413157.jpg', '20 x 1kg'),
  makeProduct('rice-st25-4x5kg', 'ST25 Rice – 4 x 5kg', 'rice', 'ST25 rice in 5kg packs for retail or foodservice.', '/images/basmati_rice_1783066413157.jpg', '4 x 5kg'),

  // ================= FLOUR & MILLING (4) =================
  makeProduct('flour-barley-flour', 'Barley Flour', 'flour-milling', 'Finely milled barley flour for baking and food manufacturing applications.', '/images/flour_besan.png'),
  makeProduct('flour-chakki-atta-10kg', 'Chakki Atta – 10kg', 'flour-milling', 'Traditional-style chakki atta wheat flour for chapati, roti and other flatbreads.', '/images/flour_chakki.png', '10kg'),
  makeProduct('flour-chakki-atta-5kg', 'Chakki Atta – 5kg', 'flour-milling', 'Traditional-style chakki atta wheat flour for chapati, roti and other flatbreads.', '/images/flour_chakki.png', '5kg'),
  makeProduct('flour-oat-flour', 'Oat Flour', 'flour-milling', 'Milled oat flour for baking, snacks and food manufacturing.', '/images/wheat_flour_bowl_1783066982192.jpg'),

  // ================= GRAINS & CEREALS (8) =================
  makeProduct('grain-barley-flakes', 'Barley Flakes', 'grains-cereals', 'Barley processed into flakes for use in breakfast cereals, baking and food manufacturing.', '/images/grain_oat_flakes.jpg'),
  makeProduct('grain-oat-flakes', 'Oat Flakes', 'grains-cereals', 'Oat flakes for breakfast cereals, baking, snacks and food manufacturing.', '/images/grain_oat_flakes.jpg'),
  makeProduct('grain-pearl-barley', 'Pearl Barley', 'grains-cereals', 'Pearl barley for soups, stews, salads and food manufacturing.', '/images/rice_steam.png'),
  makeProduct('grain-red-quinoa', 'Red Quinoa', 'grains-cereals', 'Red quinoa for salads, side dishes, cereals and food manufacturing.', '/images/grain_quinoa_red.jpg'),
  makeProduct('grain-wheat-flakes', 'Wheat Flakes', 'grains-cereals', 'Wheat flakes for breakfast cereals, baking and food manufacturing.', '/images/grain_oat_flakes.jpg'),
  makeProduct('grain-white-quinoa', 'White Quinoa', 'grains-cereals', 'White quinoa for salads, side dishes, cereals and food manufacturing.', '/images/grain_quinoa_white.jpg'),
  makeProduct('grain-whole-barley', 'Whole Barley', 'grains-cereals', 'Whole barley grain for soups, stews, milling and food manufacturing.', '/images/pulse_kabuli_chickpeas.png'),
  makeProduct('grain-whole-wheat', 'Whole Wheat', 'grains-cereals', 'Whole wheat grain for milling, processing and food manufacturing.', '/images/wheat_flour_bowl_1783066982192.jpg'),

  // ================= NUTS, SEEDS & DRIED FRUIT (12) =================
  makeProduct('nut-cashew-nuts', 'Cashew Nuts', 'nuts-seeds-dried-fruit', 'Cashew kernels for snacking, catering, baking and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-black-sunflowers', 'Black Sunflowers', 'nuts-seeds-dried-fruit', 'Black sunflower product for food or feed applications, subject to intended use confirmation.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-brown-linseed', 'Brown Linseed', 'nuts-seeds-dried-fruit', 'Brown linseed (flaxseed) for bakery, cereal, food manufacturing and ingredient use.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-golden-raisins', 'Golden Raisins', 'nuts-seeds-dried-fruit', 'Golden raisins for bakery, confectionery, cereals, catering and snack applications.', '/images/fruit_golden_raisins.jpg'),
  makeProduct('nut-green-raisins', 'Green Raisins', 'nuts-seeds-dried-fruit', 'Green raisins for snacking, bakery, confectionery and food manufacturing.', '/images/fruit_golden_raisins.jpg'),
  makeProduct('nut-black-sesame-seeds', 'Black Sesame Seeds', 'nuts-seeds-dried-fruit', 'Black sesame seeds for bakery, confectionery, toppings and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-natural-sesame-seeds', 'Natural Sesame Seeds', 'nuts-seeds-dried-fruit', 'Natural/unhulled sesame seeds for bakery, tahini, confectionery and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-walnut-kernels', 'Walnut Kernels', 'nuts-seeds-dried-fruit', 'Shelled walnut kernels for bakery, confectionery, cereals and food manufacturing.', '/images/nut_walnuts.jpg'),
  makeProduct('nut-walnuts-whole', 'Walnuts – Whole', 'nuts-seeds-dried-fruit', 'Whole walnuts in shell for retail, catering and food distribution.', '/images/nut_walnuts.jpg'),
  makeProduct('nut-golden-linseed', 'Golden Linseed', 'nuts-seeds-dried-fruit', 'Golden linseed (flaxseed) for bakery, cereals and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-sunflower-chips', 'Sunflower Chips', 'nuts-seeds-dried-fruit', 'Sunflower kernels/chips for bakery, snacks, cereals and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),
  makeProduct('nut-sunflower-hearts', 'Sunflower Hearts', 'nuts-seeds-dried-fruit', 'Shelled sunflower kernels for bakery, snacks, cereals and food manufacturing.', '/images/premium_nuts_1783067031752.jpg'),

  // ================= OTHER INGREDIENTS (1) =================
  makeProduct('other-soya-chunks', 'Soya Chunks', 'other-ingredients', 'Textured soya pieces for vegetarian and plant-based food applications.', '/images/pulses_selection_1783066940167.jpg')
];
