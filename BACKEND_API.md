# Carbonara Bike Shop — Backend API Documentation

Документация API для магазина велосипедов Carbonara Bike.

---

## 📋 Оглавление

1. [Общая информация](#общая-информация)
2. [Аутентификация](#аутентификация)
3. [Товары (Products)](#товары-products)
4. [Бренды (Brands)](#бренды-brands)
5. [Категории (Categories)](#категории-categories)
6. [Заказы (Orders)](#заказы-orders)
7. [Коды ответов](#коды-ответов)
8. [Примеры запросов](#примеры-запросов)

---

## Общая информация

**Base URL:** `https://api.carbonarabike.ru/api` (production)
**Base URL:** `http://localhost:8000/api` (development)

**Формат данных:** JSON
**Кодировка:** UTF-8

### Стандартный формат ответа

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "timestamp": "2024-03-30T12:00:00Z"
  }
}
```

### Пагинация

```json
{
  "success": true,
  "data": [ ... ],
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 150,
    "total_pages": 8
  }
}
```

---

## Аутентификация

> **Примечание:** На текущем этапе API работает без аутентификации. В будущем планируется добавить JWT-токены для административных операций.

---

## Товары (Products)

### Получить список товаров

**Запрос:**
```
GET /products
```

**Параметры запроса (query):**

| Параметр | Тип | Описание |
|----------|-----|----------|
| `page` | int | Номер страницы (default: 1) |
| `per_page` | int | Товаров на страницу (default: 20, max: 100) |
| `brand` | string | Фильтр по бренду (seka, java, twitter, cycplus) |
| `category` | string | Фильтр по категории (road, gravel, mtb, tt, ebike, frame, fullsuspension, accessories) |
| `min_price` | int | Минимальная цена |
| `max_price` | int | Максимальная цена |
| `material` | string | Материал рамы (carbon, aluminum, steel) |
| `sort` | string | Сортировка: `price_asc`, `price_desc`, `name_asc`, `newest` (default) |
| `search` | string | Поиск по названию |

**Ответ:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "slug": "exaero-gr",
      "name": "SEKA EXAERO GR",
      "brand": {
        "id": "1",
        "slug": "seka",
        "name": "SEKA"
      },
      "category": {
        "id": "2",
        "slug": "gravel",
        "name": "Гравел"
      },
      "price": 189000,
      "price_on_request": false,
      "is_new": false,
      "is_featured": true,
      "main_image": "/images/products/seka/exaero-1.jpg",
      "variants_count": 4,
      "in_stock": true
    }
  ],
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 18,
    "total_pages": 1
  }
}
```

---

### Получить товар по slug

**Запрос:**
```
GET /products/{slug}
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "slug": "exaero-gr",
    "name": "SEKA EXAERO GR",
    "brand": {
      "id": "1",
      "slug": "seka",
      "name": "SEKA"
    },
    "category": {
      "id": "2",
      "slug": "gravel",
      "name": "Гравел"
    },
    "description": "Флагманская гравийная рама из карбона Toray T1100...",
    "frame_material": "carbon",
    "weight": 820,
    "price": 189000,
    "price_on_request": false,
    "is_new": false,
    "is_featured": true,
    "images": [
      {
        "url": "/images/products/seka/exaero-1.jpg",
        "sort_order": 1,
        "is_main": true
      },
      {
        "url": "/images/products/seka/exaero-2.jpg",
        "sort_order": 2,
        "is_main": false
      }
    ],
    "variants": [
      {
        "id": "v1",
        "sku": "SEKA-EXAERO-BLK-S",
        "color": "Матовый чёрный",
        "color_hex": "#1a1a1a",
        "size": "S",
        "price": null,
        "stock_quantity": 2,
        "is_default": true
      }
    ],
    "specifications": [
      {
        "group": "Рама",
        "items": [
          { "name": "Материал", "value": "Карбон Toray T1100", "sort_order": 1 },
          { "name": "Вес рамы", "value": "820 г", "sort_order": 2 }
        ]
      }
    ]
  }
}
```

---

### Получить похожие товары

**Запрос:**
```
GET /products/{slug}/related
```

**Ответ:**
```json
{
  "success": true,
  "data": [
    {
      "id": "6",
      "slug": "spear",
      "name": "SEKA SPEAR",
      "price": 175000,
      "main_image": "/images/products/seka/spear-1.jpg"
    }
  ]
}
```

---

## Бренды (Brands)

### Получить список брендов

**Запрос:**
```
GET /brands
```

**Ответ:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "slug": "seka",
      "name": "SEKA",
      "logo_url": "/images/brands/seka-logo.png",
      "products_count": 6
    },
    {
      "id": "2",
      "slug": "java",
      "name": "Java",
      "logo_url": "/images/brands/java-logo.png",
      "products_count": 8
    }
  ]
}
```

---

## Категории (Categories)

### Получить список категорий

**Запрос:**
```
GET /categories
```

**Ответ:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "slug": "road",
      "name": "Шоссейные",
      "description": "Лёгкие и скоростные для асфальта",
      "products_count": 6
    },
    {
      "id": "2",
      "slug": "gravel",
      "name": "Гравел",
      "description": "Универсальные — асфальт и грунт",
      "products_count": 4
    }
  ]
}
```

---

## Заказы (Orders)

### Создать заказ

**Запрос:**
```
POST /orders
```

**Тело запроса:**
```json
{
  "customer": {
    "name": "Иван Петров",
    "email": "ivan@example.com",
    "phone": "+7 999 123-45-67"
  },
  "comment": "Доставка после 18:00",
  "items": [
    {
      "product_id": "1",
      "variant_id": "v1",
      "quantity": 1,
      "price": 189000
    }
  ]
}
```

**Ответ (успех):**
```json
{
  "success": true,
  "data": {
    "order_id": "ORD-2024-000123",
    "status": "new",
    "total_amount": 189000,
    "created_at": "2024-03-30T12:00:00Z"
  },
  "message": "Заказ успешно создан. Менеджер свяжется с вами в течение 15 минут."
}
```

**Ответ (ошибка):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Ошибка валидации данных",
    "details": [
      { "field": "customer.phone", "message": "Некорректный номер телефона" }
    ]
  }
}
```

---

### Получить статус заказа

**Запрос:**
```
GET /orders/{order_id}
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "order_id": "ORD-2024-000123",
    "status": "processing",
    "status_label": "В обработке",
    "total_amount": 189000,
    "items": [
      {
        "product_name": "SEKA EXAERO GR",
        "variant": "Матовый чёрный, S",
        "quantity": 1,
        "price": 189000
      }
    ],
    "created_at": "2024-03-30T12:00:00Z",
    "updated_at": "2024-03-30T12:30:00Z"
  }
}
```

---

## Коды ответов

| Код | Описание |
|-----|----------|
| 200 | Успешный запрос |
| 201 | Ресурс создан |
| 400 | Ошибка валидации |
| 404 | Ресурс не найден |
| 422 | Ошибка бизнес-логики |
| 500 | Внутренняя ошибка сервера |

---

## Примеры запросов

### cURL

**Получить список товаров:**
```bash
curl -X GET "http://localhost:8000/api/products?brand=seka&category=gravel" \
  -H "Accept: application/json"
```

**Создать заказ:**
```bash
curl -X POST "http://localhost:8000/api/orders" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "customer": {
      "name": "Иван Петров",
      "email": "ivan@example.com",
      "phone": "+7 999 123-45-67"
    },
    "items": [
      {
        "product_id": "1",
        "variant_id": "v1",
        "quantity": 1,
        "price": 189000
      }
    ]
  }'
```

### JavaScript (fetch)

**Получить товар:**
```javascript
const response = await fetch('http://localhost:8000/api/products/exaero-gr');
const json = await response.json();
console.log(json.data);
```

**Создать заказ:**
```javascript
const response = await fetch('http://localhost:8000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customer: { name: 'Иван', email: 'ivan@example.com', phone: '+79991234567' },
    items: [{ product_id: '1', variant_id: 'v1', quantity: 1, price: 189000 }]
  })
});
const json = await response.json();
```

---

## Структура базы данных

```sql
-- Brands
CREATE TABLE brands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    logo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    brand_id UUID REFERENCES brands(id),
    category_id UUID REFERENCES categories(id),
    description TEXT,
    frame_material VARCHAR(20),
    weight INTEGER,
    price INTEGER NOT NULL,
    price_on_request BOOLEAN DEFAULT FALSE,
    is_new BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Product Variants
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    sku VARCHAR(50),
    color VARCHAR(100) NOT NULL,
    color_hex CHAR(7),
    size VARCHAR(20),
    price INTEGER,
    stock_quantity INTEGER DEFAULT 0,
    is_default BOOLEAN DEFAULT FALSE
);

-- Product Images
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES product_variants(id),
    url VARCHAR(255) NOT NULL,
    sort_order INTEGER DEFAULT 0,
    is_main BOOLEAN DEFAULT FALSE
);

-- Specification Groups
CREATE TABLE specification_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    sort_order INTEGER DEFAULT 0
);

-- Specifications
CREATE TABLE specifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    group_id UUID REFERENCES specification_groups(id),
    name VARCHAR(100) NOT NULL,
    value TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(20) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    comment TEXT,
    total_amount INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    variant_id UUID REFERENCES product_variants(id),
    quantity INTEGER NOT NULL,
    price INTEGER NOT NULL
);
```

---

## Чек-лист для разработчика бэкенда

- [ ] Настроить подключение к БД
- [ ] Создать миграции для всех таблиц
- [ ] Реализовать CRUD для товаров
- [ ] Реализовать фильтрацию и пагинацию
- [ ] Реализовать создание заказов
- [ ] Добавить CORS для фронтенда
- [ ] Настроить логирование запросов
- [ ] Покрыть тестами основные эндпоинты

---

**Версия документации:** 1.0
**Дата обновления:** 2024-03-30
**Контакты:** sale@carbonarabike.ru
