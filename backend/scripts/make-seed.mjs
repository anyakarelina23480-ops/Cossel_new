import { readFileSync, writeFileSync } from 'node:fs';

const categoriesFile = readFileSync('src/categories/categories.seed.ts', 'utf-8');
const categoryNames = [...categoriesFile.matchAll(/name: '([^']+)'/g)].map(
  (match) => match[1],
);

const db = JSON.parse(readFileSync('../frontend/db.json', 'utf-8'));

const products = db.products
  .filter((item) => categoryNames.includes(item.category))
  .map((item, index) => ({
    id: index + 1,
    name: item.name,
    brand: item.brand,
    categoryId: categoryNames.indexOf(item.category) + 1,
    image: item.image,
    type: item.type,
    ingredients: item.ingredients,
    description: item.description,
  }));

const content = `import type { Product } from './product.entity';

export const seedProducts: Product[] = ${JSON.stringify(products, null, 2)};
`;

writeFileSync('src/products/products.seed.ts', content, 'utf-8');

console.log(`Перенесено товаров: ${products.length}`);
console.log(`Пропущено (неизвестная категория): ${db.products.length - products.length}`);