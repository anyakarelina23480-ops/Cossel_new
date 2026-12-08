import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const categories = [
  ['Тушь', 'eyes'],
  ['Тени для век', 'eyes'],
  ['Подводка', 'eyes'],
  ['Карандаш для глаз', 'eyes'],
  ['Тональный крем', 'face'],
  ['Пудра', 'face'],
  ['Консилер', 'face'],
  ['Румяна', 'face'],
  ['Хайлайтер', 'face'],
  ['Праймер', 'face'],
  ['Бронзер', 'face'],
  ['Помада', 'lips'],
  ['Блеск для губ', 'lips'],
  ['Карандаш для губ', 'lips'],
  ['Тинт', 'lips'],
];

const features = [
  ['чувствительные', 'eyes'],
  ['нормальные', 'eyes'],
  ['сухая', 'face'],
  ['жирная', 'face'],
  ['нормальная', 'face'],
  ['комбинированная', 'face'],
  ['сухие', 'lips'],
  ['нормальные', 'lips'],
  ['увлажнённые', 'lips'],
];

const q = (value) => `'${String(value).replaceAll(`'`, `''`)}'`;

const values = (rows) =>
  rows.map((row, i) => `  ${row}${i === rows.length - 1 ? ';' : ','}`);

const db = JSON.parse(readFileSync('../frontend/db.json', 'utf-8'));

const products = [];
let skipped = 0;

for (const item of db.products) {
  const categoryId = categories.findIndex(([name]) => name === item.category) + 1;

  if (categoryId === 0) {
    skipped += 1; // категория товара не из списка
    continue;
  }

  products.push({ ...item, id: products.length + 1, categoryId });
}

const lines = ['-- Начальные данные (создано скриптом make-sql-seed.mjs)', ''];

lines.push(
  'INSERT INTO categories (id, name, group_code) VALUES',
  ...values(categories.map(([name, group], i) => `(${i + 1}, ${q(name)}, ${q(group)})`)),
  '',
  'INSERT INTO features (id, name, group_code) VALUES',
  ...values(features.map(([name, group], i) => `(${i + 1}, ${q(name)}, ${q(group)})`)),
  '',
  'INSERT INTO products (id, name, brand, category_id, image, ingredients, description) VALUES',
  ...values(
    products.map(
      (p) =>
        `(${p.id}, ${q(p.name)}, ${q(p.brand)}, ${p.categoryId}, ${q(p.image.replace('/src/assets/images/', '/images/'))}, ${q(p.ingredients)}, ${q(p.description)})`,
    ),
  ),
  '',
);

for (const p of products) {
  lines.push(
    'INSERT INTO product_features (product_id, feature_id)',
    `SELECT ${p.id}, f.id FROM features f JOIN categories c ON c.group_code = f.group_code`,
    `WHERE c.id = ${p.categoryId} AND f.name IN (${p.type.map(q).join(', ')});`,
  );
}

lines.push(
  '',
  `SELECT setval(pg_get_serial_sequence('categories', 'id'), ${categories.length});`,
  `SELECT setval(pg_get_serial_sequence('features', 'id'), ${features.length});`,
  `SELECT setval(pg_get_serial_sequence('products', 'id'), ${products.length});`,
);

mkdirSync('database', { recursive: true });
writeFileSync('database/seed.sql', lines.join('\n') + '\n', 'utf-8');

console.log(`Товаров в seed.sql: ${products.length}`);
console.log(`Пропущено (неизвестная категория): ${skipped}`);