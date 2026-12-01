import type { Product } from './product.entity';

export const seedProducts: Product[] = [
  {
    "id": 1,
    "name": "Рассыпчатая фиксирующая пудра Essence fix & last 14h",
    "brand": "Essence",
    "categoryId": 6,
    "image": "/src/assets/images/essence_fixandlast14h.jpg",
    "type": [
      "жирная",
      "нормальная",
      "комбинированная"
    ],
    "ingredients": "zea mays (corn) starch, mica, tapioca starch, magnesium stearate, ci 77891 (titanium dioxide)",
    "description": "Рассыпчатая пудра fix & LAST 14h обеспечивает водостойкий эффект и фиксацию макияжа сроком до 14 часов."
  },
  {
    "id": 2,
    "name": "Тональный cc-крем для лица spf10 Luxvisage active complex",
    "brand": "Luxvisage",
    "categoryId": 5,
    "image": "/src/assets/images/luxvisage_activecomplex.jpg",
    "type": [
      "нормальная",
      "комбинированная"
    ],
    "ingredients": "Aqua, Glycerin, Ethylhexyl Methoxycinnamate, Cyclopentasiloxane, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Propylene Glycol Dicaprylate/Dicaprate, Octyldodecanol, C13-15 Alkane, Cyclohexasiloxane, Acetamidoethoxyethanol, Octyldodecyl Xyloside, PEG-30 Dipolyhydroxystearate, Dimethicone, Dimethicone Crosspolymer, Cetyl Dimethicone, Methyl Methacrylate Crosspolymer, Polyacrylate-13, Polyisobutene, Triethoxycaprylylsilane, Tocopheryl Acetate, Polysorbate 20, Phenoxyethanol, Methylparaben, Propylparaben, Ethylparaben, Parfum, Dimethyl Phenethyl Acetate",
    "description": "Идеально подстраивается под тон кожи, улучшает её естественный оттенок, обеспечивает максимальную цветокоррекцию."
  },
  {
    "id": 3,
    "name": "Матовый консилер Essence camouflage+ matt",
    "brand": "Essence",
    "categoryId": 7,
    "image": "/src/assets/images/essence_camouflagematt.jpg",
    "type": [
      "жирная",
      "нормальная",
      "комбинированная"
    ],
    "ingredients": "Aqua (Water), Talc, Dicaprylyl Ether, Isononyl Isononanoate, Glycerin, Isododecane, Polyglyceryl-3 Polyricinoleate, Tocopherol, Polyglyceryl-3 Diisostearate, Disteardimonium Hectorite, Potassium Cetyl Phosphate, Sodium Chloride, Synthetic Beeswax, Ethylhexylglycerin, Xanthan Gum, Lecithin, Tetrasodium Glutamate Diacetate, Ascorbyl Palmitate, Citric Acid, Phenoxyethanol, Parfum (Fragrance), CI 77491 (Iron Oxides), CI 77492 (Iron Oxides), CI 77499 (Iron Oxides), CI 77891 (Titanium Dioxide)",
    "description": "Жидкий матовый консилер с очень высокой степенью покрытия — универсальное средство для эффективной маскировки заметных несовершенств кожи, стойкий."
  },
  {
    "id": 4,
    "name": "Кремовая губная помада-стик Love Generationpure kaif",
    "brand": "Love Generation",
    "categoryId": 12,
    "image": "/src/assets/images/lovegeneration_kaif.jpg",
    "type": [
      "нормальные",
      "увлажнённые"
    ],
    "ingredients": "Ricinus communis (castor) oil, cera microcrystallina, isopropyl myristate, phenyl trimethicone, bis-diglyceryl-polyacyladipate-2, paraffin, caprylic/capric triglycerides, octyldodecanol, ethylhexyl palmitate, isononyl isononanoate, copernicia cerifera cera, synthetic fluorphlogopite, silica dimethyl silylate, helianthus annuus seed cera, montan acid wax, hydrogenated styrene/methyl styrene/indene copolymer, shorea robusta resin, ascorbyl palmitate, tocopherol, methylparaben, propylparaben, внт, aluminum hydroxide, triethoxycaprylylsilane, aroma, benzyl alcohol, benzyl benzoate, citral, eugenol",
    "description": "Продукт с кремовой пигментированной текстурой равномерно прокрашивает губы и оставляет комфортный глянцевый финиш."
  },
  {
    "id": 5,
    "name": "Ультрастойкая подводка для глаз Eveline Precise Brush",
    "brand": "Eveline",
    "categoryId": 3,
    "image": "/src/assets/images/eveline_precisebrush.jpg",
    "type": [
      "нормальные",
      "средние"
    ],
    "ingredients": "Aqua (Water), Styrene/Acrylates Copolymer, Butylene Glycol, Peg-40 Hydrogenated Castor Oil, Phenoxyethanol, Capryl Glycol, Acrylates Copolymer, Betaine, Sodium Dehydroacetate, Glycerin, Hydroxyethylcellulose, Etylhexylglicerin, Panthenol, Biotinoyl Tripeptide-1, CI 77499",
    "description": "Новая подводка для глаз заканчивается точной, мягкой кисточкой, благодаря которой нарисовать стрелки легко и просто."
  },
  {
    "id": 6,
    "name": "Parisa Cosmetics Ghost Tape",
    "brand": "Parisa Cosmetisc",
    "categoryId": 2,
    "image": "/src/assets/images/parisa_ghosttape.jpg",
    "type": [
      "нормальные",
      "чувствительные"
    ],
    "ingredients": "Talc, Mica, Magnesium Stearate, Silica, Paraffinum Liquidum/Mineral Oll, Ethylhexyl Palmitate, Polybutene, Petrolatum Dimethicone, Microcrystalline Wax, Diazolidinyl Urea, Methylparaben, Ropylparaben. May Contain/Pigment: Cl 77007, CI 77891, CI 77499, Cl 77492, CI 77491, Cl 16035, CJ 15850, CI 15850:1, Cl 19140:1, Cl 42090, CI 45410:1, Calcium Sodiurn Borosilicate/Titanium Dioxide/Tin Oxide",
    "description": "Палетка теней Ghost Tape открывает новые горизонты для создания выразительных и ярких образов. Сочетание насыщенных и стойких оттенков работают вместе, чтобы подчеркнуть вашу красоту в любых ситуациях. Текстуры специально разработаны так, чтобы идеально наносились на веки. Формула легкая, пигментированная, благодаря чему даже самые смелые цвета выглядят эффектно."
  }
];
