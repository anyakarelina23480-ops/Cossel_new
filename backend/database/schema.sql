DROP TABLE IF EXISTS product_features, products, features, categories CASCADE;

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    group_code VARCHAR(10) NOT NULL
        CHECK (group_code IN ('eyes', 'face', 'lips'))
);

CREATE TABLE features (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    group_code VARCHAR(10) NOT NULL
        CHECK (group_code IN ('eyes', 'face', 'lips')),
    UNIQUE (name, group_code)
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL CHECK (LENGTH(TRIM(name)) > 0),
    brand VARCHAR(100) NOT NULL CHECK (LENGTH(TRIM(brand)) > 0),
    category_id INTEGER NOT NULL,
    image VARCHAR(500) NOT NULL CHECK (LENGTH(TRIM(image)) > 0),
    ingredients TEXT NOT NULL CHECK (LENGTH(TRIM(ingredients)) > 0),
    description TEXT NOT NULL CHECK (LENGTH(TRIM(description)) > 0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    FOREIGN KEY (category_id)
        REFERENCES categories (id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE product_features (
    product_id INTEGER NOT NULL,
    feature_id INTEGER NOT NULL,
    PRIMARY KEY (product_id, feature_id),
    FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    FOREIGN KEY (feature_id) REFERENCES features (id) ON DELETE CASCADE
);