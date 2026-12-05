-- Начальные данные (создано скриптом make-sql-seed.mjs)

INSERT INTO categories (id, name, group_code) VALUES
  (1, 'Тушь', 'eyes'),
  (2, 'Тени для век', 'eyes'),
  (3, 'Подводка', 'eyes'),
  (4, 'Карандаш для глаз', 'eyes'),
  (5, 'Тональный крем', 'face'),
  (6, 'Пудра', 'face'),
  (7, 'Консилер', 'face'),
  (8, 'Румяна', 'face'),
  (9, 'Хайлайтер', 'face'),
  (10, 'Праймер', 'face'),
  (11, 'Бронзер', 'face'),
  (12, 'Помада', 'lips'),
  (13, 'Блеск для губ', 'lips'),
  (14, 'Карандаш для губ', 'lips'),
  (15, 'Тинт', 'lips');

INSERT INTO features (id, name, group_code) VALUES
  (1, 'чувствительные', 'eyes'),
  (2, 'нормальные', 'eyes'),
  (3, 'сухая', 'face'),
  (4, 'жирная', 'face'),
  (5, 'нормальная', 'face'),
  (6, 'комбинированная', 'face'),
  (7, 'сухие', 'lips'),
  (8, 'нормальные', 'lips'),
  (9, 'увлажнённые', 'lips');

INSERT INTO products (id, name, brand, category_id, image, ingredients, description) VALUES
  (1, 'Рассыпчатая фиксирующая пудра Essence fix & last 14h', 'Essence', 6, '/src/assets/images/essence_fixandlast14h.jpg', 'zea mays (corn) starch, mica, tapioca starch, magnesium stearate, ci 77891 (titanium dioxide)', 'Рассыпчатая пудра fix & LAST 14h обеспечивает водостойкий эффект и фиксацию макияжа сроком до 14 часов.'),
  (2, 'Тональный cc-крем для лица spf10 Luxvisage active complex', 'Luxvisage', 5, '/src/assets/images/luxvisage_activecomplex.jpg', 'Aqua, Glycerin, Ethylhexyl Methoxycinnamate, Cyclopentasiloxane, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Propylene Glycol Dicaprylate/Dicaprate, Octyldodecanol, C13-15 Alkane, Cyclohexasiloxane, Acetamidoethoxyethanol, Octyldodecyl Xyloside, PEG-30 Dipolyhydroxystearate, Dimethicone, Dimethicone Crosspolymer, Cetyl Dimethicone, Methyl Methacrylate Crosspolymer, Polyacrylate-13, Polyisobutene, Triethoxycaprylylsilane, Tocopheryl Acetate, Polysorbate 20, Phenoxyethanol, Methylparaben, Propylparaben, Ethylparaben, Parfum, Dimethyl Phenethyl Acetate', 'Идеально подстраивается под тон кожи, улучшает её естественный оттенок, обеспечивает максимальную цветокоррекцию.'),
  (3, 'Матовый консилер Essence camouflage+ matt', 'Essence', 7, '/src/assets/images/essence_camouflagematt.jpg', 'Aqua (Water), Talc, Dicaprylyl Ether, Isononyl Isononanoate, Glycerin, Isododecane, Polyglyceryl-3 Polyricinoleate, Tocopherol, Polyglyceryl-3 Diisostearate, Disteardimonium Hectorite, Potassium Cetyl Phosphate, Sodium Chloride, Synthetic Beeswax, Ethylhexylglycerin, Xanthan Gum, Lecithin, Tetrasodium Glutamate Diacetate, Ascorbyl Palmitate, Citric Acid, Phenoxyethanol, Parfum (Fragrance), CI 77491 (Iron Oxides), CI 77492 (Iron Oxides), CI 77499 (Iron Oxides), CI 77891 (Titanium Dioxide)', 'Жидкий матовый консилер с очень высокой степенью покрытия — универсальное средство для эффективной маскировки заметных несовершенств кожи, стойкий.'),
  (4, 'Кремовая губная помада-стик Love Generationpure kaif', 'Love Generation', 12, '/src/assets/images/lovegeneration_kaif.jpg', 'Ricinus communis (castor) oil, cera microcrystallina, isopropyl myristate, phenyl trimethicone, bis-diglyceryl-polyacyladipate-2, paraffin, caprylic/capric triglycerides, octyldodecanol, ethylhexyl palmitate, isononyl isononanoate, copernicia cerifera cera, synthetic fluorphlogopite, silica dimethyl silylate, helianthus annuus seed cera, montan acid wax, hydrogenated styrene/methyl styrene/indene copolymer, shorea robusta resin, ascorbyl palmitate, tocopherol, methylparaben, propylparaben, внт, aluminum hydroxide, triethoxycaprylylsilane, aroma, benzyl alcohol, benzyl benzoate, citral, eugenol', 'Продукт с кремовой пигментированной текстурой равномерно прокрашивает губы и оставляет комфортный глянцевый финиш.'),
  (5, 'Ультрастойкая подводка для глаз Eveline Precise Brush', 'Eveline', 3, '/src/assets/images/eveline_precisebrush.jpg', 'Aqua (Water), Styrene/Acrylates Copolymer, Butylene Glycol, Peg-40 Hydrogenated Castor Oil, Phenoxyethanol, Capryl Glycol, Acrylates Copolymer, Betaine, Sodium Dehydroacetate, Glycerin, Hydroxyethylcellulose, Etylhexylglicerin, Panthenol, Biotinoyl Tripeptide-1, CI 77499', 'Новая подводка для глаз заканчивается точной, мягкой кисточкой, благодаря которой нарисовать стрелки легко и просто.'),
  (6, 'Parisa Cosmetics Ghost Tape', 'Parisa Cosmetisc', 2, '/src/assets/images/parisa_ghosttape.jpg', 'Talc, Mica, Magnesium Stearate, Silica, Paraffinum Liquidum/Mineral Oll, Ethylhexyl Palmitate, Polybutene, Petrolatum Dimethicone, Microcrystalline Wax, Diazolidinyl Urea, Methylparaben, Ropylparaben. May Contain/Pigment: Cl 77007, CI 77891, CI 77499, Cl 77492, CI 77491, Cl 16035, CJ 15850, CI 15850:1, Cl 19140:1, Cl 42090, CI 45410:1, Calcium Sodiurn Borosilicate/Titanium Dioxide/Tin Oxide', 'Палетка теней Ghost Tape открывает новые горизонты для создания выразительных и ярких образов. Сочетание насыщенных и стойких оттенков работают вместе, чтобы подчеркнуть вашу красоту в любых ситуациях. Текстуры специально разработаны так, чтобы идеально наносились на веки. Формула легкая, пигментированная, благодаря чему даже самые смелые цвета выглядят эффектно.');

INSERT INTO product_features (product_id, feature_id)
SELECT 1, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 6 AND f.name IN ('жирная', 'нормальная', 'комбинированная');
INSERT INTO product_features (product_id, feature_id)
SELECT 2, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 5 AND f.name IN ('нормальная', 'комбинированная');
INSERT INTO product_features (product_id, feature_id)
SELECT 3, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 7 AND f.name IN ('жирная', 'нормальная', 'комбинированная');
INSERT INTO product_features (product_id, feature_id)
SELECT 4, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 12 AND f.name IN ('нормальные', 'увлажнённые');
INSERT INTO product_features (product_id, feature_id)
SELECT 5, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 3 AND f.name IN ('нормальные');
INSERT INTO product_features (product_id, feature_id)
SELECT 6, f.id FROM features f JOIN categories c ON c.group_code = f.group_code
WHERE c.id = 2 AND f.name IN ('нормальные', 'чувствительные');

SELECT setval(pg_get_serial_sequence('categories', 'id'), 15);
SELECT setval(pg_get_serial_sequence('features', 'id'), 9);
SELECT setval(pg_get_serial_sequence('products', 'id'), 6);
