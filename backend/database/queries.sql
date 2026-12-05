SELECT * FROM products ORDER BY id;

SELECT id, name, brand FROM products WHERE brand = 'Essence';

SELECT id, name FROM products WHERE name ILIKE '%пудра%';

SELECT brand, name FROM products ORDER BY brand ASC, name ASC;

INSERT INTO products (name, brand, category_id, image, ingredients, description)
VALUES ('Тестовая помада', 'Essence', 12, '/images/test.jpg',
        'Ricinus communis oil', 'Описание тестового товара')
RETURNING id;

INSERT INTO product_features (product_id, feature_id)
SELECT p.id, f.id
FROM products p, features f
WHERE p.name = 'Тестовая помада' AND f.group_code = 'lips' AND f.name = 'нормальные';

UPDATE products
SET description = 'Обновлённое описание'
WHERE name = 'Тестовая помада';

DELETE FROM products WHERE name = 'Тестовая помада';

SELECT p.id, p.name AS product, p.brand, c.name AS category
FROM products p
JOIN categories c ON c.id = p.category_id
ORDER BY p.id;

SELECT p.name AS product, c.name AS category,
       STRING_AGG(f.name, ', ' ORDER BY f.id) AS features
FROM products p
JOIN categories c ON c.id = p.category_id
JOIN product_features pf ON pf.product_id = p.id
JOIN features f ON f.id = pf.feature_id
GROUP BY p.id, p.name, c.name
ORDER BY p.id;

SELECT c.name AS category, COUNT(p.id) AS product_count
FROM categories c
LEFT JOIN products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY product_count DESC, c.name;

SELECT brand, COUNT(*) AS product_count
FROM products
GROUP BY brand
HAVING COUNT(*) > 1
ORDER BY product_count DESC;

SELECT p.name, p.brand
FROM products p
JOIN categories c ON c.id = p.category_id
JOIN product_features pf ON pf.product_id = p.id
JOIN features f ON f.id = pf.feature_id
WHERE c.name = 'Пудра'
  AND f.name = 'жирная'
  AND p.ingredients NOT ILIKE '%paraben%';

-- проверка на ошибки
INSERT INTO products (name, brand, category_id, image, ingredients, description)
VALUES ('Тест', 'Essence', 999, '/images/test.jpg', 'x', 'x');

INSERT INTO products (name, brand, category_id, image, ingredients, description)
VALUES ('   ', 'Essence', 12, '/images/test.jpg', 'x', 'x');

INSERT INTO categories (name, group_code) VALUES ('Пудра', 'face');