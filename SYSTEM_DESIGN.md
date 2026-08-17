# Thiết kế Hệ thống Website Bán Mỹ phẩm Trang điểm

## 1. Tổng quan Dự án

### 1.1. Mô tả
Website thương mại điện tử chuyên bán mỹ phẩm trang điểm với 931 sản phẩm từ 57 thương hiệu, bao gồm 10 nhóm sản phẩm chính: foundation, lipstick, eyeliner, mascara, eyeshadow, blush, bronzer, nail polish, eyebrow, lip liner.

### 1.2. Phân tích Dữ liệu Nguồn (products.json)
- **Tổng sản phẩm**: 931
- **Thương hiệu**: 57 brands
- **Nhóm sản phẩm**: 10 product_types
- **Dữ liệu đầy đủ**: name (931), image_link (931), description (906)
- **Dữ liệu thiếu**: rating (chỉ 340/931 có), currency (563/931 null), category (424/931 null)
- **Màu sắc**: 692/931 sản phẩm có product_colors với hex_value
- **Giá**: $0-77, 54 sản phẩm có giá ≤0 (cần làm sạch)
- **Vấn đề**: 17 ảnh dùng http (cần nâng lên https), 930 api_featured_image dùng protocol-relative URLs

### 1.3. Mục tiêu Kỹ thuật
- **Frontend-focused**: UI/UX xuất sắc, tối ưu tốc độ, SEO tốt
- **Backend đơn giản**: Ưu tiên open-source để tập trung phát triển frontend
- **Chatbot đơn giản**: NLP query → filter database → trả kết quả
- **Scalable**: Có thể mở rộng về sau

---

## 2. Kiến trúc Hệ thống

### 2.1. Tech Stack

#### Frontend
- **Framework**: Next.js 14+ (App Router)
  - SSR/SSG cho SEO
  - Image optimization tự động
  - API routes cho BFF pattern
- **UI Library**: React 18+
- **Styling**: TailwindCSS + Headless UI
- **State Management**: Zustand (giỏ hàng), React Query (server state)
- **Forms**: React Hook Form + Zod validation
- **Payment**: Stripe Elements
- **i18n**: next-intl (đa ngôn ngữ)

#### Backend (Option 1 - Recommended)
- **E-commerce Engine**: Medusa 2.0 (Node.js)
  - Open-source Shopify alternative
  - Headless commerce out-of-box
  - REST + Admin APIs sẵn có
  - Plugin system: payment, email, storage
- **Database**: PostgreSQL 15+
- **Cache**: Redis
- **Search**: Meilisearch (fast, typo-tolerant)
- **File Storage**: S3-compatible (MinIO local / AWS S3 prod)
- **Email**: SendGrid / Mailgun

#### Backend (Option 2 - Lighter)
- **BaaS**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **Custom API**: Next.js API routes + tRPC
- **Search**: Meilisearch cloud hoặc Supabase full-text search

#### Chatbot
- **NLP Service**: Python FastAPI
- **NLP Library**: spaCy (Vietnamese model) + keyword extraction
- **Intent**: Query parse → filter generation
- **No AI model training**: Rule-based + synonym matching

#### DevOps
- **Hosting**: Vercel (frontend) + Railway/Render (backend)
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry (errors) + Vercel Analytics

---

### 2.2. Kiến trúc Tổng thể

```
┌─────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │           Next.js App (Vercel / Netlify)                    │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────┐  │ │
│  │  │  Public  │  │   User   │  │  Admin   │  │  Chatbot  │  │ │
│  │  │  Pages   │  │Dashboard │  │Dashboard │  │    UI     │  │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └───────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
└───────────────────────────────┬─────────────────────────────────┘
                                │ HTTPS / REST APIs
┌───────────────────────────────┴─────────────────────────────────┐
│                         BACKEND LAYER                            │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │  Medusa Server  │  │  Meilisearch    │  │ Chatbot Service │ │
│  │  (Commerce API) │  │  (Search Index) │  │ (NLP FastAPI)   │ │
│  │  Port: 9000     │  │  Port: 7700     │  │ Port: 8001      │ │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘ │
│           │                    │                     │          │
│  ┌────────┴────────────────────┴─────────────────────┴────────┐ │
│  │                    PostgreSQL 15                            │ │
│  │   ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │ │
│  │   │ Products │  │  Users   │  │  Orders  │  │  Reviews │  │ │
│  │   └──────────┘  └──────────┘  └──────────┘  └──────────┘  │ │
│  └─────────────────────────────────────────────────────────────┘ │
│  ┌─────────────────┐  ┌─────────────────┐                       │
│  │  Redis Cache    │  │  S3 Storage     │                       │
│  └─────────────────┘  └─────────────────┘                       │
└──────────────────────────────────────────────────────────────────┘
                                │
┌───────────────────────────────┴─────────────────────────────────┐
│                      EXTERNAL SERVICES                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │  Stripe  │  │ SendGrid │  │  Sentry  │  │ Cloudinary │      │
│  │ Payment  │  │   Email  │  │  Error   │  │   Image    │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└──────────────────────────────────────────────────────────────────┘
```

---

## 3. Database Schema

### 3.1. Core Tables (Medusa mặc định có sẵn)

Medusa đã có sẵn các tables: `product`, `product_variant`, `product_option`, `product_category`, `user`, `customer`, `order`, `cart`, `payment`, `shipping`, `region`, `country`. Chúng ta chỉ cần extend thêm:

### 3.2. Extended Schema

```sql
-- ============================================================================
-- PRODUCTS EXTENSION (extend Medusa product table)
-- ============================================================================

-- Medusa product table có: id, title, subtitle, description, handle, thumbnail, status, created_at, updated_at
-- Thêm metadata JSON field cho custom data:

-- Custom product metadata structure (stored in product.metadata JSON):
-- {
--   "brand": "colourpop",
--   "product_type": "lipstick",
--   "category": "liquid",
--   "tag_list": ["cruelty free", "vegan"],
--   "original_id": 1048,
--   "website_link": "https://...",
--   "product_api_url": "https://..."
-- }

-- Product Colors (many-to-many with variants)
CREATE TABLE product_color (
  id VARCHAR PRIMARY KEY,
  product_id VARCHAR NOT NULL REFERENCES product(id) ON DELETE CASCADE,
  hex_value VARCHAR(7) NOT NULL, -- #RRGGBB
  colour_name VARCHAR(100) NOT NULL,
  variant_id VARCHAR REFERENCES product_variant(id), -- link to specific variant
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_product_color_product (product_id),
  INDEX idx_product_color_hex (hex_value)
);

-- Reviews & Ratings
CREATE TABLE product_review (
  id VARCHAR PRIMARY KEY,
  product_id VARCHAR NOT NULL REFERENCES product(id) ON DELETE CASCADE,
  customer_id VARCHAR NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
  order_id VARCHAR REFERENCES "order"(id), -- chỉ cho phép review nếu đã mua
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(200),
  comment TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_review_product (product_id),
  INDEX idx_review_customer (customer_id),
  INDEX idx_review_status (status)
);

-- ============================================================================
-- USER & AUTHENTICATION
-- ============================================================================

-- Medusa có: customer (email, first_name, last_name, phone, metadata)
-- Extend với custom fields trong metadata:
-- {
--   "avatar_url": "https://...",
--   "birth_date": "1990-01-01",
--   "gender": "female",
--   "email_verified": true,
--   "status": "active" | "inactive"
-- }

-- Email verification tokens
CREATE TABLE email_verification (
  id VARCHAR PRIMARY KEY,
  customer_id VARCHAR NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
  token VARCHAR(64) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  verified_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_verification_token (token),
  INDEX idx_verification_customer (customer_id)
);

-- Password reset tokens
CREATE TABLE password_reset (
  id VARCHAR PRIMARY KEY,
  customer_id VARCHAR NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
  token VARCHAR(64) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_reset_token (token)
);

-- ============================================================================
-- ORDER EXTENSION
-- ============================================================================

-- Medusa order có: id, status, customer_id, email, payment_status, fulfillment_status
-- Thêm custom fields:

CREATE TABLE order_status_history (
  id VARCHAR PRIMARY KEY,
  order_id VARCHAR NOT NULL REFERENCES "order"(id) ON DELETE CASCADE,
  from_status VARCHAR(50),
  to_status VARCHAR(50) NOT NULL,
  reason TEXT, -- lý do từ chối đơn hàng
  changed_by VARCHAR, -- admin user id
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_order_history (order_id, created_at)
);

-- ============================================================================
-- ADMIN & ROLES
-- ============================================================================

-- Medusa có: user (admin users) với role system
-- Extend metadata cho custom permissions

-- Admin activity logs
CREATE TABLE admin_activity_log (
  id VARCHAR PRIMARY KEY,
  user_id VARCHAR NOT NULL REFERENCES "user"(id),
  action VARCHAR(100) NOT NULL, -- 'product.create', 'order.update', 'user.deactivate'
  entity_type VARCHAR(50), -- 'product', 'order', 'customer'
  entity_id VARCHAR,
  details JSONB, -- full action details
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_admin_log_user (user_id, created_at),
  INDEX idx_admin_log_entity (entity_type, entity_id)
);

-- ============================================================================
-- CHATBOT & SUGGESTIONS
-- ============================================================================

-- Product suggestions from users
CREATE TABLE product_suggestion (
  id VARCHAR PRIMARY KEY,
  customer_id VARCHAR REFERENCES customer(id) ON DELETE SET NULL,
  product_name VARCHAR(200) NOT NULL,
  brand VARCHAR(100),
  description TEXT,
  image_url VARCHAR(500),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'rejected')),
  admin_notes TEXT,
  reviewed_by VARCHAR REFERENCES "user"(id),
  reviewed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_suggestion_status (status),
  INDEX idx_suggestion_customer (customer_id)
);

-- Chatbot conversation history (optional - for analytics)
CREATE TABLE chatbot_conversation (
  id VARCHAR PRIMARY KEY,
  session_id VARCHAR(64) NOT NULL,
  customer_id VARCHAR REFERENCES customer(id) ON DELETE SET NULL,
  message TEXT NOT NULL,
  intent VARCHAR(50), -- 'search', 'recommend', 'product_info'
  extracted_filters JSONB, -- {"brand": "maybelline", "price_max": 20}
  response_products JSONB, -- array of product ids
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_chatbot_session (session_id, created_at),
  INDEX idx_chatbot_customer (customer_id)
);

-- ============================================================================
-- ANALYTICS & STATISTICS
-- ============================================================================

-- Product view tracking
CREATE TABLE product_view (
  id VARCHAR PRIMARY KEY,
  product_id VARCHAR NOT NULL REFERENCES product(id) ON DELETE CASCADE,
  customer_id VARCHAR REFERENCES customer(id) ON DELETE SET NULL,
  session_id VARCHAR(64),
  created_at TIMESTAMP DEFAULT NOW(),
  INDEX idx_view_product_date (product_id, created_at),
  INDEX idx_view_customer (customer_id)
);

-- Cart abandonment tracking (Medusa cart có sẵn, chỉ cần query)

-- Sales statistics (materialized view - refresh daily)
CREATE MATERIALIZED VIEW sales_statistics AS
SELECT 
  DATE_TRUNC('month', o.created_at) as month,
  COUNT(DISTINCT o.id) as order_count,
  SUM(o.total) as revenue,
  COUNT(DISTINCT o.customer_id) as unique_customers,
  AVG(o.total) as avg_order_value
FROM "order" o
WHERE o.status NOT IN ('cancelled', 'draft')
GROUP BY DATE_TRUNC('month', o.created_at);

CREATE INDEX idx_sales_stats_month ON sales_statistics(month);
```

---

## 4. API Endpoints

### 4.1. Medusa Built-in APIs

Medusa cung cấp sẵn:

**Store API (Public/Customer)**
- `GET /store/products` - Danh sách sản phẩm (có filter, sort, pagination)
- `GET /store/products/:id` - Chi tiết sản phẩm
- `POST /store/auth` - Đăng nhập
- `POST /store/customers` - Đăng ký
- `GET /store/customers/me` - Thông tin user
- `POST /store/carts` - Tạo giỏ hàng
- `POST /store/carts/:id/line-items` - Thêm sản phẩm vào giỏ
- `POST /store/carts/:id/payment-sessions` - Khởi tạo thanh toán
- `POST /store/carts/:id/complete` - Hoàn tất đơn hàng
- `GET /store/orders/:id` - Chi tiết đơn hàng

**Admin API**
- `GET /admin/products` - Quản lý sản phẩm
- `POST /admin/products` - Tạo sản phẩm
- `PUT /admin/products/:id` - Cập nhật sản phẩm
- `DELETE /admin/products/:id` - Xóa sản phẩm
- `GET /admin/orders` - Quản lý đơn hàng
- `POST /admin/orders/:id` - Cập nhật đơn hàng
- `GET /admin/customers` - Quản lý khách hàng

### 4.2. Custom API Extensions (Next.js API Routes)

#### Authentication & User Management

```
POST   /api/auth/register
Body:  { email, password, first_name, last_name, phone? }
Return: { customer, token }

POST   /api/auth/verify-email
Body:  { token }
Return: { success: true }

POST   /api/auth/resend-verification
Body:  { email }
Return: { success: true }

POST   /api/auth/forgot-password
Body:  { email }
Return: { success: true }

POST   /api/auth/reset-password
Body:  { token, new_password }
Return: { success: true }

GET    /api/customers/me/profile
Return: { customer with full metadata }

PUT    /api/customers/me/profile
Body:  { first_name, last_name, phone, avatar_url, birth_date, gender }
Return: { customer }

PUT    /api/customers/me/password
Body:  { current_password, new_password }
Return: { success: true }

GET    /api/customers/me/orders
Query: page, limit, status?
Return: { orders[], count, page, total_pages }

GET    /api/customers/me/orders/:id
Return: { order with line_items, shipping, payment, status_history }

POST   /api/customers/me/orders/:id/cancel
Body:  { reason? }
Return: { order }
Note:  Chỉ cho phép hủy khi status = 'pending' hoặc 'payment_received'
```

#### Product Reviews

```
POST   /api/products/:id/reviews
Body:  { rating, title?, comment }
Auth:  Required (customer)
Return: { review }
Note:  Kiểm tra customer đã mua sản phẩm chưa

GET    /api/products/:id/reviews
Query: page=1, limit=10, sort=newest|helpful|rating
Return: { reviews[], average_rating, count, distribution: {5: 10, 4: 5, ...} }

PUT    /api/reviews/:id
Body:  { rating?, title?, comment? }
Auth:  Required (owner)
Return: { review }

DELETE /api/reviews/:id
Auth:  Required (owner or admin)
Return: { success: true }
```

#### Product Suggestions

```
POST   /api/suggestions
Body:  { product_name, brand?, description?, image_url? }
Auth:  Required (customer)
Return: { suggestion }

GET    /api/customers/me/suggestions
Return: { suggestions[] }
```

#### Search & Filters

```
GET    /api/products/search
Query: q (search term), brand[], product_type[], category[], 
       price_min, price_max, rating_min, tags[], colors[],
       sort=newest|price_low|price_high|rating|popular,
       page=1, limit=24
Return: { products[], facets, count, page, total_pages }
Note:  Query Meilisearch hoặc PostgreSQL với full-text search

GET    /api/products/featured
Query: limit=10
Return: { products[] }
Note:  Sản phẩm nổi bật (high rating, top views, or manually curated)

GET    /api/products/filters
Return: { 
  brands: [{name, count}],
  product_types: [{name, count}],
  price_range: {min, max},
  colors: [{hex, name, count}],
  tags: [string]
}
```

#### Analytics (Internal)

```
POST   /api/analytics/view
Body:  { product_id, session_id }
Return: { success: true }
Note:  Track product views
```

---

### 4.3. Admin Custom APIs

```
# User Management
GET    /api/admin/customers
Query: page, limit, status?, search?
Return: { customers[], count }

PUT    /api/admin/customers/:id/status
Body:  { status: 'active' | 'inactive' }
Return: { customer }

# Product Categories Management (Medusa có sẵn /admin/product-categories)

# Order Management Extension
PUT    /api/admin/orders/:id/status
Body:  { status: 'confirmed' | 'rejected', reason? }
Return: { order }
Note:  Gửi email notification

GET    /api/admin/orders/:id/history
Return: { status_history[] }

# Product Suggestions Management
GET    /api/admin/suggestions
Query: status?, page, limit
Return: { suggestions[], count }

PUT    /api/admin/suggestions/:id
Body:  { status: 'approved' | 'rejected', admin_notes? }
Auth:  Admin
Return: { suggestion }

# Statistics & Reports
GET    /api/admin/statistics/overview
Query: date_from?, date_to?
Return: {
  revenue: { total, by_month[] },
  orders: { total, by_status{} },
  customers: { total, new_this_month },
  products: { total, out_of_stock }
}

GET    /api/admin/statistics/best-sellers
Query: period=7d|30d|90d|1y, limit=10
Return: { products[] with sales_count, revenue }

GET    /api/admin/statistics/revenue-by-month
Query: year?
Return: { months[] }

# Activity Logs
GET    /api/admin/activity-logs
Query: user_id?, action?, entity_type?, date_from?, date_to?, page, limit
Return: { logs[], count }
```

---

### 4.4. Chatbot API

```
POST   /api/chatbot/query
Body:  { message: string, session_id?: string, customer_id?: string }
Return: {
  intent: 'search' | 'recommend' | 'product_info' | 'unknown',
  response_text: string,
  products: [{id, name, price, image}],
  filters_applied: {brand?, product_type?, price_range?},
  suggestions: string[]
}

Flow:
1. NLP parse message → extract intent + entities
2. Map entities → database filters
3. Query products từ Meilisearch/PostgreSQL
4. Generate natural response
5. Log conversation

Examples:
- "Tìm son môi màu đỏ giá dưới 20 đô" 
  → intent: search, filters: {product_type: lipstick, colors: red-range, price_max: 20}
- "Gợi ý phấn nền cho da dầu"
  → intent: recommend, filters: {product_type: foundation, tags: [oil-control, matte]}
```

---

## 5. Chatbot System Design

### 5.1. Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   CHATBOT SERVICE (FastAPI)                  │
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │              │    │              │    │              │  │
│  │  NLP Parser  │───▶│Query Builder │───▶│   Product    │  │
│  │   (spaCy)    │    │  (Filters)   │    │   Searcher   │  │
│  │              │    │              │    │              │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         │                    │                    │         │
│         ▼                    ▼                    ▼         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Response Generator (Templates)             │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
         │                          │                    │
         ▼                          ▼                    ▼
    PostgreSQL              Meilisearch           Conversation Log
```

### 5.2. NLP Processing Pipeline

**Step 1: Intent Detection (Rule-based)**

```python
intents = {
  'search': ['tìm', 'tìm kiếm', 'có', 'bán', 'show', 'xem'],
  'recommend': ['gợi ý', 'nên mua', 'phù hợp', 'dùng được', 'recommend'],
  'product_info': ['thông tin', 'chi tiết', 'về', 'review', 'đánh giá'],
  'price': ['giá', 'bao nhiêu', 'price', 'cost'],
  'compare': ['so sánh', 'khác', 'tốt hơn', 'compare']
}
```

**Step 2: Entity Extraction**

```python
entities = {
  'product_type': {
    'lipstick': ['son', 'lipstick', 'son môi', 'lip'],
    'foundation': ['phấn nền', 'foundation', 'kem nền'],
    'eyeliner': ['kẻ mắt', 'eyeliner', 'bút kẻ mắt'],
    'mascara': ['mascara', 'chuốt mi'],
    'eyeshadow': ['phấn mắt', 'eyeshadow', 'phấn mắt'],
    'blush': ['má hồng', 'blush', 'phấn má'],
    # ...
  },
  'brand': ['maybelline', 'loreal', 'nyx', 'colourpop', ...],
  'color': {
    'red': ['đỏ', 'red', 'đô'],
    'pink': ['hồng', 'pink'],
    'nude': ['nude', 'tự nhiên', 'cam', 'nâu nhạt'],
    # ...
  },
  'price': {
    'pattern': r'(dưới|trên|từ|đến|under|over|below|above)\s*(\d+)',
    'currency_map': {'đô': 'USD', 'dollar': 'USD', '$': 'USD'}
  },
  'skin_type': ['da dầu', 'da khô', 'da hỗn hợp', 'da nhạy cảm'],
  'features': ['lâu trôi', 'waterproof', 'matte', 'không chì', 'vegan', 'cruelty free']
}
```

**Step 3: Query Builder**

```python
def build_filter(entities):
  filters = {}
  
  if 'product_type' in entities:
    filters['product_type'] = entities['product_type']
  
  if 'brand' in entities:
    filters['brand'] = entities['brand']
  
  if 'color' in entities:
    # Map color name → hex range
    filters['color_hex'] = get_hex_range(entities['color'])
  
  if 'price' in entities:
    if entities['price']['operator'] == 'under':
      filters['price_max'] = entities['price']['value']
    # ...
  
  if 'features' in entities:
    filters['tags'] = entities['features']
  
  return filters
```

**Step 4: Response Generation**

```python
templates = {
  'search_found': "Mình tìm thấy {count} sản phẩm {product_type} phù hợp:",
  'search_empty': "Không tìm thấy {product_type} {condition}. Bạn thử tìm {suggestion}?",
  'recommend': "Dựa trên tiêu chí {criteria}, mình gợi ý {count} sản phẩm:",
  'price_info': "{product_name} hiện có giá {price} {currency}.",
}
```

### 5.3. Chatbot Tech Stack

```
- Language: Python 3.11+
- Framework: FastAPI
- NLP: spaCy (vi_core_news_lg model)
- DB Client: asyncpg (PostgreSQL)
- Search: meilisearch-python-async
- Caching: Redis (frequently asked queries)
- Deploy: Docker container
```

---

## 6. Frontend UI Structure (Tree)

### 6.1. Tổng quan Component Hierarchy

```
App (Next.js 14 App Router)
│
├── (public) - Guest-accessible routes
│   ├── / - Homepage
│   ├── /products - Product listing
│   ├── /products/[slug] - Product detail
│   ├── /search - Search results
│   ├── /categories/[slug] - Category page
│   ├── /brands/[slug] - Brand page
│   ├── /auth/login - Login
│   ├── /auth/register - Register
│   ├── /auth/verify-email/[token] - Email verification
│   ├── /auth/forgot-password - Forgot password
│   └── /auth/reset-password/[token] - Reset password
│
├── (customer) - Authenticated customer routes
│   ├── /account - Dashboard
│   │   ├── /account/profile - Profile settings
│   │   ├── /account/orders - Order history
│   │   ├── /account/orders/[id] - Order detail
│   │   ├── /account/reviews - My reviews
│   │   └── /account/suggestions - Product suggestions
│   ├── /cart - Shopping cart
│   ├── /checkout - Checkout flow
│   │   ├── /checkout/shipping - Shipping info
│   │   ├── /checkout/payment - Payment
│   │   └── /checkout/confirmation - Order confirmation
│   └── /wishlist - Saved products (optional)
│
└── (admin) - Admin dashboard
    ├── /admin - Admin overview
    ├── /admin/products - Product management
    │   ├── /admin/products/list - Product list
    │   ├── /admin/products/create - Create product
    │   └── /admin/products/[id]/edit - Edit product
    ├── /admin/categories - Category management
    ├── /admin/orders - Order management
    │   ├── /admin/orders/list - Orders list
    │   └── /admin/orders/[id] - Order detail & actions
    ├── /admin/customers - Customer management
    │   ├── /admin/customers/list - Customers list
    │   └── /admin/customers/[id] - Customer detail
    ├── /admin/reviews - Review moderation
    ├── /admin/suggestions - Product suggestions
    ├── /admin/statistics - Reports & analytics
    │   ├── /admin/statistics/overview - Dashboard
    │   ├── /admin/statistics/sales - Sales reports
    │   └── /admin/statistics/products - Product analytics
    └── /admin/settings - System settings
```

---

### 6.2. Guest (Khách viếng thăm) UI Details

#### 6.2.1. Homepage `/`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  Header (Sticky)                                            │
│  ┌──────────┐  Search Bar  │ Cart(0) │ Login/Register     │
│  │   Logo   │               │         │                     │
│  └──────────┘              Navigation: Categories, Brands  │
├─────────────────────────────────────────────────────────────┤
│  Hero Section                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Large Banner Image (Carousel)                       │  │
│  │  "Discover Your Perfect Look"                        │  │
│  │  [ Shop Now CTA ]                                    │  │
│  └──────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  Featured Products Section                                  │
│  "Best Sellers" | "New Arrivals" | "Hot Deals"             │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐        │
│  │ Prod │  │ Prod │  │ Prod │  │ Prod │  │ Prod │        │
│  │ Card │  │ Card │  │ Card │  │ Card │  │ Card │        │
│  └──────┘  └──────┘  └──────┘  └──────┘  └──────┘        │
│  [ View All → ]                                            │
├─────────────────────────────────────────────────────────────┤
│  Shop by Category                                           │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │ Lipstick   │  │ Foundation │  │ Eye Makeup │           │
│  │  [Icon]    │  │  [Icon]    │  │  [Icon]    │           │
│  └────────────┘  └────────────┘  └────────────┘           │
├─────────────────────────────────────────────────────────────┤
│  Shop by Brand                                              │
│  Horizontal scrollable brand logos                          │
├─────────────────────────────────────────────────────────────┤
│  Chatbot Widget (Fixed Bottom Right)                       │
│  ┌──────────────┐                                          │
│  │ 💬 Chat      │                                          │
│  └──────────────┘                                          │
├─────────────────────────────────────────────────────────────┤
│  Footer                                                     │
│  About | Contact | Terms | Privacy | Social Links          │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- `Header`: Logo, SearchBar, CartButton, AuthButtons, MainNav
- `HeroCarousel`: Auto-play banner slides
- `ProductGrid`: Grid of ProductCard
- `ProductCard`: Image, name, brand, price, rating, quick view, add to cart
- `CategoryGrid`: Category tiles with icons
- `BrandCarousel`: Horizontal scroll of brand logos
- `ChatbotWidget`: Floating chat button
- `Footer`: Links, newsletter signup, social icons

---

#### 6.2.2. Product Listing `/products`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  Header (same as homepage)                                  │
├─────────────────────────────────────────────────────────────┤
│  Breadcrumb: Home > Products                                │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌───────────────────────────────────┐│
│  │  Filters        │  │  Products Grid                    ││
│  │  (Sidebar)      │  │                                   ││
│  │                 │  │  Sort: [Dropdown]  Grid/List      ││
│  │  Brand          │  │  ─────────────────────────────────││
│  │  ☐ Maybelline   │  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐    ││
│  │  ☐ NYX          │  │  │Prod│ │Prod│ │Prod│ │Prod│    ││
│  │  ☐ Colourpop    │  │  └────┘ └────┘ └────┘ └────┘    ││
│  │                 │  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐    ││
│  │  Category       │  │  │Prod│ │Prod│ │Prod│ │Prod│    ││
│  │  ☐ Lipstick     │  │  └────┘ └────┘ └────┘ └────┘    ││
│  │  ☐ Foundation   │  │                                   ││
│  │                 │  │  Pagination: 1 2 3 ... Next       ││
│  │  Price Range    │  │                                   ││
│  │  [Slider]       │  │                                   ││
│  │  $0 ───── $77   │  │                                   ││
│  │                 │  │                                   ││
│  │  Rating         │  │                                   ││
│  │  ☐ 5★ & up      │  │                                   ││
│  │  ☐ 4★ & up      │  │                                   ││
│  │                 │  │                                   ││
│  │  Colors         │  │                                   ││
│  │  ○○○○○○○        │  │                                   ││
│  │                 │  │                                   ││
│  │  Tags           │  │                                   ││
│  │  ☐ Vegan        │  │                                   ││
│  │  ☐ Cruelty Free │  │                                   ││
│  │                 │  │                                   ││
│  │  [Clear All]    │  │                                   ││
│  └─────────────────┘  └───────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- `FilterSidebar`: Collapsible filter groups
  - `BrandFilter`: Checkbox list with search
  - `CategoryFilter`: Checkbox list
  - `PriceRangeSlider`: Dual thumb slider
  - `RatingFilter`: Star rating checkboxes
  - `ColorFilter`: Color swatches
  - `TagFilter`: Tag chips
- `ProductGrid`: Responsive grid (4 cols desktop, 2 cols mobile)
- `SortDropdown`: Sort options (newest, price, rating, popular)
- `Pagination`: Page numbers + prev/next

**Query params:**
```
/products?brand=maybelline,nyx&category=lipstick&price_min=5&price_max=20&rating=4&color=red&tag=vegan&sort=price_low&page=2
```

---

#### 6.2.3. Product Detail `/products/[slug]`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  Header                                                     │
├─────────────────────────────────────────────────────────────┤
│  Breadcrumb: Home > Products > Lipstick > Product Name     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────┐  ┌──────────────────────────────┐│
│  │  Product Images      │  │  Product Info                ││
│  │  ┌────────────────┐  │  │                              ││
│  │  │   Main Image   │  │  │  Brand: Maybelline           ││
│  │  │                │  │  │  Product Name                ││
│  │  │                │  │  │  ★★★★☆ 4.3 (128 reviews)    ││
│  │  └────────────────┘  │  │                              ││
│  │  [Thumb] [Thumb]     │  │  $15.99                      ││
│  │  [Thumb] [Thumb]     │  │  In Stock (45 items)         ││
│  └──────────────────────┘  │                              ││
│                             │  Color: [○○○○○]             ││
│                             │  Selected: Pink Blush        ││
│                             │                              ││
│                             │  Quantity: [-] 1 [+]         ││
│                             │                              ││
│                             │  [ Add to Cart ]             ││
│                             │  [ Buy Now ]                 ││
│                             │                              ││
│                             │  Share: [f] [t] [ig]         ││
│                             └──────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│  Tabs: Description | Ingredients | Reviews | Q&A            │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  Product description text...                          │  │
│  │  - Long-wearing formula                               │  │
│  │  - Cruelty free                                       │  │
│  └───────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  Customer Reviews                                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ★★★★★ 5.0  by Jane Doe  | 2 days ago               │  │
│  │  "Love this lipstick! Long-lasting..."               │  │
│  └──────────────────────────────────────────────────────┘  │
│  [ Write a Review ] (requires login)                       │
├─────────────────────────────────────────────────────────────┤
│  Related Products                                           │
│  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐                  │
│  │ Prod │  │ Prod │  │ Prod │  │ Prod │                  │
│  └──────┘  └──────┘  └──────┘  └──────┘                  │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- `ProductImageGallery`: Main image + thumbnails, lightbox zoom
- `ProductInfo`: Title, brand, rating, price, stock
- `ColorSelector`: Color swatches (product_colors)
- `QuantitySelector`: +/- buttons
- `AddToCartButton`: Add to cart action
- `ShareButtons`: Social media share
- `TabPanel`: Description, ingredients, reviews tabs
- `ReviewList`: List of customer reviews
- `ReviewForm`: Write review (authenticated users only)
- `RelatedProducts`: Carousel of similar products

---

#### 6.2.4. Search Results `/search?q=...`

**Similar to Product Listing, but:**
- Show search query at top: "Results for: lipstick"
- Highlight matching terms in product names/descriptions
- Show "No results" state with suggestions
- Recently searched terms (localStorage)

---

#### 6.2.5. Authentication Pages

**Login `/auth/login`:**
```
┌─────────────────────────────────────────┐
│  Logo                                   │
│                                         │
│  Sign In to Your Account                │
│  ┌─────────────────────────────────┐   │
│  │ Email                           │   │
│  │ [________________]              │   │
│  │                                 │   │
│  │ Password                        │   │
│  │ [________________]              │   │
│  │ [Show]                          │   │
│  │                                 │   │
│  │ ☐ Remember me                   │   │
│  │                                 │   │
│  │ [ Sign In ]                     │   │
│  │                                 │   │
│  │ Forgot password?                │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Don't have an account? Sign Up         │
└─────────────────────────────────────────┘
```

**Register `/auth/register`:**
```
┌─────────────────────────────────────────┐
│  Create Your Account                    │
│  ┌─────────────────────────────────┐   │
│  │ First Name  [__________]        │   │
│  │ Last Name   [__________]        │   │
│  │ Email       [__________]        │   │
│  │ Phone       [__________]        │   │
│  │ Password    [__________]        │   │
│  │ Confirm     [__________]        │   │
│  │                                 │   │
│  │ ☐ I agree to Terms & Conditions │   │
│  │                                 │   │
│  │ [ Create Account ]              │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Already have account? Sign In          │
└─────────────────────────────────────────┘
```

**Components:**
- `LoginForm`: Email/password fields, validation
- `RegisterForm`: Multi-field form with validation
- `ForgotPasswordForm`: Email input
- `ResetPasswordForm`: New password input

---

### 6.3. User (Authenticated Customer) UI Details

#### 6.3.1. Account Dashboard `/account`

**Layout:**
```
┌─────────────────────────────────────────────────────────────┐
│  Header (with user avatar & name)                           │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────┐  ┌──────────────────────────────────┐  │
│  │  Sidebar       │  │  Dashboard Content               │  │
│  │                │  │                                  │  │
│  │  👤 Profile    │  │  Welcome back, John!             │  │
│  │  📦 Orders     │  │                                  │  │
│  │  ⭐ Reviews    │  │  Quick Stats:                    │  │
│  │  💡 Suggestions│  │  ┌─────────┐ ┌─────────┐        │  │
│  │  🚪 Logout     │  │  │ Orders  │ │ Reviews │        │  │
│  │                │  │  │   12    │ │    8    │        │  │
│  └────────────────┘  │  └─────────┘ └─────────┘        │  │
│                      │                                  │  │
│                      │  Recent Orders:                  │  │
│                      │  ┌──────────────────────────┐    │  │
│                      │  │ #12345 | $45.99 | Shipped│    │  │
│                      │  └──────────────────────────┘    │  │
│                      └──────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- `AccountLayout`: Sidebar + content area
- `AccountNav`: Navigation links
- `DashboardStats`: Quick stats cards
- `RecentOrders`: Recent order list

---

#### 6.3.2. Profile Settings `/account/profile`

```
┌─────────────────────────────────────────┐
│  Profile Settings                       │
│  ┌─────────────────────────────────┐   │
│  │  ┌─────┐                        │   │
│  │  │ AVA │  [ Upload Photo ]      │   │
│  │  └─────┘                        │   │
│  │                                 │   │
│  │  First Name  [John___________]  │   │
│  │  Last Name   [Doe____________]  │   │
│  │  Email       [john@mail.com__]  │   │
│  │  Phone       [+1234567890____]  │   │
│  │  Birth Date  [1990-01-01_____]  │   │
│  │  Gender      [○ Male ○ Female]  │   │
│  │                                 │   │
│  │  [ Save Changes ]               │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Change Password                        │
│  ┌─────────────────────────────────┐   │
│  │  Current Password  [__________] │   │
│  │  New Password      [__________] │   │
│  │  Confirm Password  [__________] │   │
│  │  [ Update Password ]            │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

#### 6.3.3. Order History `/account/orders`

```
┌───────────────────────────────────────────────────────────┐
│  My Orders                                                │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Filters: [All] [Pending] [Shipped] [Delivered]  │   │
│  └───────────────────────────────────────────────────┘   │
│                                                           │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Order #12345        Date: 2024-01-15             │   │
│  │  ┌────┐  Product Name x2           $45.99        │   │
│  │  │IMG │  Status: Shipped                          │   │
│  │  └────┘  [ View Details ]  [ Track ]              │   │
│  └───────────────────────────────────────────────────┘   │
│                                                           │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Order #12344        Date: 2024-01-10             │   │
│  │  ┌────┐  Product Name x1           $25.99        │   │
│  │  │IMG │  Status: Pending                          │   │
│  │  └────┘  [ View Details ]  [ Cancel Order ]       │   │
│  └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
```

---

#### 6.3.4. Order Detail `/account/orders/[id]`

```
┌───────────────────────────────────────────────────────────┐
│  Order #12345                                             │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Order Status: Shipped                             │  │
│  │  Placed: Jan 15, 2024  |  Estimated: Jan 20, 2024  │  │
│  │                                                     │  │
│  │  ● Pending     (Jan 15, 10:00 AM)                  │  │
│  │  ● Confirmed   (Jan 15, 11:30 AM)                  │  │
│  │  ● Shipped     (Jan 16, 09:00 AM)                  │  │
│  │  ○ Delivered   (Estimated Jan 20)                  │  │
│  └────────────────────────────────────────────────────┘  │
│                                                           │
│  Items:                                                   │
│  ┌────┐  Product Name                     $25.99 x2     │
│  │IMG │  Color: Pink, Size: Standard                    │
│  └────┘                                                  │
│  ┌────┐  Product Name 2                   $15.99 x1     │
│  │IMG │  Color: Red                                     │
│  └────┘                                                  │
│                                                           │
│  Shipping Address:                                        │
│  John Doe, 123 Main St, City, 12345                      │
│                                                           │
│  Payment: Visa **** 1234                                  │
│                                                           │
│  Summary:                                                 │
│  Subtotal:    $67.97                                      │
│  Shipping:    $5.00                                       │
│  Tax:         $5.02                                       │
│  Total:       $77.99                                      │
│                                                           │
│  [ Download Invoice ]  [ Cancel Order ]                   │
└───────────────────────────────────────────────────────────┘
```

---

#### 6.3.5. Shopping Cart `/cart`

```
┌───────────────────────────────────────────────────────────┐
│  Shopping Cart (3 items)                                  │
│  ┌────────────────────────────────┐  ┌─────────────────┐ │
│  │  Cart Items                   │  │  Order Summary  │ │
│  │  ┌────┐  Product 1            │  │                 │ │
│  │  │IMG │  $25.99               │  │  Subtotal: $67  │ │
│  │  └────┘  Color: Pink          │  │  Shipping: $5   │ │
│  │          Qty: [-] 2 [+]  [X]  │  │  Tax: $5        │ │
│  │                               │  │  ───────────────│ │
│  │  ┌────┐  Product 2            │  │  Total: $77     │ │
│  │  │IMG │  $15.99               │  │                 │ │
│  │  └────┘  Qty: [-] 1 [+]  [X]  │  │  [Checkout]     │ │
│  └────────────────────────────────┘  └─────────────────┘ │
└───────────────────────────────────────────────────────────┘
```

---

#### 6.3.6. Checkout Flow `/checkout/*`

**Step 1: Shipping `/checkout/shipping`**
```
┌───────────────────────────────────────────────────────────┐
│  Checkout (Step 1/3)                                      │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Shipping Information                             │   │
│  │  Full Name      [_____________________________]   │   │
│  │  Phone          [_____________________________]   │   │
│  │  Address Line 1 [_____________________________]   │   │
│  │  Address Line 2 [_____________________________]   │   │
│  │  City           [______________]                  │   │
│  │  State/Province [______________]                  │   │
│  │  ZIP Code       [______________]                  │   │
│  │  Country        [Dropdown_______]                 │   │
│  │                                                   │   │
│  │  ☐ Save this address for next time               │   │
│  │                                                   │   │
│  │  [ Continue to Payment → ]                        │   │
│  └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
```

**Step 2: Payment `/checkout/payment`**
```
┌───────────────────────────────────────────────────────────┐
│  Checkout (Step 2/3)                                      │
│  ┌───────────────────────────────────────────────────┐   │
│  │  Payment Method                                   │   │
│  │  ○ Credit/Debit Card (Stripe)                     │   │
│  │  ○ PayPal                                         │   │
│  │                                                   │   │
│  │  Card Number     [____-____-____-____]            │   │
│  │  Name on Card    [_____________________________]  │   │
│  │  Expiry Date     [MM/YY]  CVV [___]               │   │
│  │                                                   │   │
│  │  [ ← Back ]  [ Place Order → ]                    │   │
│  └───────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
```

**Step 3: Confirmation `/checkout/confirmation`**
```
┌───────────────────────────────────────────────────────────┐
│  ✓ Order Placed Successfully!                             │
│  Order #12345                                             │
│                                                           │
│  Thank you for your order!                                │
│  A confirmation email has been sent to john@mail.com      │
│                                                           │
│  [ View Order Details ]  [ Continue Shopping ]            │
└───────────────────────────────────────────────────────────┘
```

---

#### 6.3.7. My Reviews `/account/reviews`

```
┌───────────────────────────────────────────────────────────┐
│  My Reviews                                               │
│  ┌────┐  Product Name              ★★★★★ 5.0            │
│  │IMG │  "Great product! Love it..."                     │
│  └────┘  Posted: Jan 10, 2024                            │
│          [ Edit ]  [ Delete ]                             │
│                                                           │
│  ┌────┐  Product Name 2            ★★★★☆ 4.0            │
│  │IMG │  "Good quality but..."                           │
│  └────┘  Posted: Jan 5, 2024                             │
└───────────────────────────────────────────────────────────┘
```

---

#### 6.3.8. Product Suggestions `/account/suggestions`

```
┌───────────────────────────────────────────────────────────┐
│  My Product Suggestions                                   │
│  [ + Suggest New Product ]                                │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Suggested: Fenty Beauty Foundation                 │ │
│  │  Status: Pending Review                             │ │
│  │  Submitted: Jan 10, 2024                            │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  Suggested: Rare Beauty Blush                       │ │
│  │  Status: Approved ✓                                 │ │
│  │  Admin Note: "Added to catalog, thank you!"         │ │
│  └─────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────┘
```

**Suggest Form Modal:**
```
┌────────────────────────────────────────┐
│  Suggest a Product                     │
│  Product Name    [___________________] │
│  Brand           [___________________] │
│  Description     [___________________] │
│                  [___________________] │
│  Image URL       [___________________] │
│  (optional)                            │
│                                        │
│  [ Cancel ]  [ Submit Suggestion ]     │
└────────────────────────────────────────┘
```

---

### 6.4. Admin Dashboard UI Details

#### 6.4.1. Admin Overview `/admin`

```
┌─────────────────────────────────────────────────────────────┐
│  Admin Header: Logo | Dashboard | Products | Orders | ...  │
├─────────────────────────────────────────────────────────────┤
│  Admin Dashboard                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Products │  │  Orders  │  │Customers │  │ Revenue  │   │
│  │   931    │  │    245   │  │   1,234  │  │ $45,678  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                             │
│  Recent Orders:                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ #12345 | John Doe | $77.99 | Pending | [View]       │  │
│  │ #12344 | Jane Doe | $45.00 | Shipped | [View]       │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Pending Actions:                                           │
│  - 5 orders awaiting confirmation                           │
│  - 12 reviews awaiting approval                             │
│  - 3 product suggestions to review                          │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.2. Product Management `/admin/products/list`

```
┌─────────────────────────────────────────────────────────────┐
│  Products                            [ + Add New Product ]  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Search: [_______________]  Filter: [All/Active/...] │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌────┐  Product Name            │ $25.99 │ 45 │ Active   │
│  │IMG │  Brand: Maybelline       │ [Edit] [Delete]        │
│  └────┘                                                     │
│  ┌────┐  Product Name 2          │ $15.99 │ 0  │ Inactive │
│  │IMG │  Brand: NYX              │ [Edit] [Delete]        │
│  └────┘                                                     │
│                                                             │
│  Pagination: 1 2 3 ... Next                                 │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.3. Product Create/Edit `/admin/products/create`

```
┌─────────────────────────────────────────────────────────────┐
│  Create New Product                                         │
│  ┌──────────────────────┐  ┌──────────────────────────────┐│
│  │  Basic Info          │  │  Images                      ││
│  │  Name     [________] │  │  ┌────┐ ┌────┐ ┌────┐       ││
│  │  Brand    [________] │  │  │ +  │ │IMG │ │IMG │       ││
│  │  Price    [________] │  │  └────┘ └────┘ └────┘       ││
│  │  Currency [Dropdown] │  │                              ││
│  │  Type     [Dropdown] │  │  Inventory                   ││
│  │  Category [Dropdown] │  │  SKU      [________]         ││
│  │  Tags     [________] │  │  Stock    [________]         ││
│  │  ☐ Active            │  │  ☑ Track inventory           ││
│  │                      │  │                              ││
│  │  Description         │  │  Colors                      ││
│  │  [_______________]   │  │  [ + Add Color Variant ]     ││
│  │  [_______________]   │  │  #FF5733 - Red Passion       ││
│  │                      │  │  #C70039 - Deep Red          ││
│  │  [ Cancel ] [ Save ] │  └──────────────────────────────┘│
│  └──────────────────────┘                                  │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.4. Order Management `/admin/orders/list`

```
┌─────────────────────────────────────────────────────────────┐
│  Orders                                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Filter: [All][Pending][Confirmed][Shipped][Rejected]│  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  #12345 | John Doe | $77.99 | Pending  | Jan 15 | [View]  │
│  #12344 | Jane Doe | $45.00 | Shipped  | Jan 14 | [View]  │
│  #12343 | Bob      | $30.00 | Rejected | Jan 13 | [View]  │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.5. Order Detail (Admin) `/admin/orders/[id]`

```
┌─────────────────────────────────────────────────────────────┐
│  Order #12345                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Customer: John Doe (john@mail.com)                  │  │
│  │  Status: Pending                                     │  │
│  │  Date: Jan 15, 2024  |  Total: $77.99               │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Items: (same as customer view)                             │
│                                                             │
│  Admin Actions:                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Update Status:                                      │  │
│  │  ○ Confirm Order                                     │  │
│  │  ○ Mark as Shipped                                   │  │
│  │  ○ Reject Order                                      │  │
│  │                                                      │  │
│  │  Reason (if rejecting):                              │  │
│  │  [____________________________________________]       │  │
│  │                                                      │  │
│  │  [ Update Order ]                                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Status History:                                            │
│  Pending → Jan 15, 10:00 AM (System)                        │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.6. Customer Management `/admin/customers/list`

```
┌─────────────────────────────────────────────────────────────┐
│  Customers                                                  │
│  Search: [_______________]  Status: [All/Active/Inactive]   │
│                                                             │
│  John Doe | john@mail.com | 12 orders | Active  | [View]   │
│  Jane Doe | jane@mail.com |  5 orders | Active  | [View]   │
│  Bob Smith| bob@mail.com  |  0 orders | Inactive| [View]   │
└─────────────────────────────────────────────────────────────┘
```

**Customer Detail:**
```
┌─────────────────────────────────────────────────────────────┐
│  Customer: John Doe                                         │
│  Email: john@mail.com  |  Phone: +1234567890               │
│  Status: Active  [ Deactivate Account ]                     │
│                                                             │
│  Order History: (12 orders, $567 total)                     │
│  Recent Orders:                                             │
│  #12345 | $77.99 | Pending  | Jan 15                        │
│  #12320 | $45.00 | Shipped  | Jan 10                        │
│                                                             │
│  Reviews: (8 reviews)                                       │
│  ★★★★★ Product Name - "Great!" - Jan 10                     │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.7. Review Moderation `/admin/reviews`

```
┌─────────────────────────────────────────────────────────────┐
│  Reviews                                                    │
│  Filter: [All][Pending][Approved][Rejected]                 │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ★★★★★ 5.0 | John Doe | Product Name | Pending      │  │
│  │  "Great product! Love the color and quality..."      │  │
│  │  Posted: Jan 15, 2024                                │  │
│  │  [ Approve ]  [ Reject ]  [ View Product ]           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.8. Product Suggestions `/admin/suggestions`

```
┌─────────────────────────────────────────────────────────────┐
│  Product Suggestions                                        │
│  Filter: [Pending][Reviewing][Approved][Rejected]           │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Fenty Beauty Foundation                             │  │
│  │  Suggested by: Jane Doe (jane@mail.com)              │  │
│  │  Brand: Fenty Beauty                                 │  │
│  │  Description: "Great coverage for all skin tones..." │  │
│  │  Status: Pending                                     │  │
│  │                                                      │  │
│  │  Admin Notes: [_________________________________]     │  │
│  │  [ Mark as Reviewing ]  [ Approve ]  [ Reject ]      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

#### 6.4.9. Statistics Dashboard `/admin/statistics/overview`

```
┌─────────────────────────────────────────────────────────────┐
│  Statistics & Reports                                       │
│  Date Range: [Jan 1 - Jan 31, 2024]                         │
│                                                             │
│  Revenue by Month (Chart):                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │     $50K                                             │  │
│  │     $40K    ▄▄                                       │  │
│  │     $30K  ▄▄██▄▄                                     │  │
│  │     $20K▄▄████████▄▄                                 │  │
│  │     $10K████████████████                             │  │
│  │          Jan Feb Mar Apr May                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  Best Selling Products:                                     │
│  1. Product Name - 150 sales - $3,750                       │
│  2. Product Name 2 - 120 sales - $3,000                     │
│  3. Product Name 3 - 100 sales - $2,500                     │
│                                                             │
│  Top Customers:                                             │
│  1. John Doe - 12 orders - $567                             │
│  2. Jane Doe - 10 orders - $450                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 6.5. Chatbot Widget (All Pages)

```
Fixed Bottom Right:
┌─────────────────────────┐
│  💬 Chat with us        │  ← Collapsed state
└─────────────────────────┘

Expanded state:
┌──────────────────────────────┐
│  💬 Makeup Assistant    [_X]│
├──────────────────────────────┤
│  Bot: Hi! How can I help?   │
│  You: Tìm son môi đỏ        │
│  Bot: Tìm thấy 25 sản phẩm: │
│  ┌────┐ Product 1            │
│  │IMG │ $15.99  [View]       │
│  └────┘                      │
├──────────────────────────────┤
│  [Type message...]    [Send] │
└──────────────────────────────┘
```

**Features:**
- Persistent across pages (session-based)
- Auto-suggestions (quick replies)
- Product cards in chat
- Direct "Add to cart" from chat
- History saved (logged-in users)

---

## 7. Authentication & Authorization Flow

### 7.1. Guest → User Registration Flow

```
1. Guest clicks "Register"
2. Fill registration form (email, password, name, phone)
3. Submit → POST /api/auth/register
4. System:
   - Create customer record (status: inactive)
   - Generate verification token
   - Send verification email
5. Show message: "Check your email to verify account"
6. User clicks link in email → GET /auth/verify-email/[token]
7. System activates account → Redirect to login
8. User logs in → JWT token stored in httpOnly cookie
```

### 7.2. Login Flow

```
1. User submits email + password → POST /api/auth/login
2. Backend validates credentials
3. If valid: Generate JWT token → Set httpOnly cookie
4. Frontend: Redirect to /account or previous page
5. Subsequent requests: Cookie automatically sent
```

### 7.3. Password Reset Flow

```
1. User clicks "Forgot Password"
2. Enter email → POST /api/auth/forgot-password
3. System:
   - Generate reset token (expires in 1 hour)
   - Send reset email with link
4. User clicks link → /auth/reset-password/[token]
5. Enter new password → POST /api/auth/reset-password
6. System: Update password, invalidate token
7. Redirect to login with success message
```

### 7.4. Authorization Levels

```
Guest (Unauthenticated):
- View products, search, categories
- View product details, reviews
- View public pages

User (Authenticated Customer):
- All Guest permissions +
- Add to cart, checkout
- View/edit profile
- View order history, cancel orders
- Write reviews
- Submit product suggestions
- Use chatbot with history

Admin:
- All User permissions +
- Manage products (CRUD)
- Manage categories
- Manage orders (confirm, reject, update status)
- Manage customers (view, activate/deactivate)
- Moderate reviews
- Manage product suggestions
- View analytics & reports
- View activity logs

Middleware checks:
- /account/* → require authenticated user
- /admin/* → require admin role
- /api/admin/* → require admin JWT token
```

---

## 8. Email System

### 8.1. Email Templates

**Account Verification**
```
Subject: Verify your account at [Site Name]
Body:
  Hi {first_name},
  
  Thank you for registering!
  Click below to verify your email:
  
  [Verify Email Button] → /auth/verify-email/{token}
  
  Link expires in 24 hours.
```

**Password Reset**
```
Subject: Reset your password
Body:
  Hi {first_name},
  
  Someone requested a password reset for your account.
  
  [Reset Password Button] → /auth/reset-password/{token}
  
  Link expires in 1 hour.
  If you didn't request this, ignore this email.
```

**Order Confirmation (User)**
```
Subject: Order #{order_id} confirmed
Body:
  Hi {first_name},
  
  Your order has been placed successfully!
  
  Order #: {order_id}
  Total: {total}
  
  Items:
  - {product_name} x{quantity} - {price}
  
  Shipping to: {address}
  
  [View Order Details]
```

**Order Status Update (User)**
```
Subject: Order #{order_id} - Status Update
Body:
  Hi {first_name},
  
  Your order #{order_id} status has been updated to: {status}
  
  {if status == 'confirmed'}
    Your order is being prepared for shipment.
  {/if}
  
  {if status == 'shipped'}
    Your order is on the way!
    Tracking: {tracking_number}
  {/if}
  
  {if status == 'rejected'}
    Unfortunately, your order has been cancelled.
    Reason: {reason}
    Refund will be processed within 3-5 business days.
  {/if}
  
  [View Order Details]
```

**Monthly Revenue Report (Admin)**
```
Subject: Monthly Sales Report - {month} {year}
Body:
  Hi Admin,
  
  Here's your monthly sales summary for {month}:
  
  Total Revenue: ${total_revenue}
  Total Orders: {order_count}
  Average Order Value: ${avg_order_value}
  New Customers: {new_customer_count}
  
  Top 5 Products:
  1. {product_name} - {sales_count} sales
  ...
  
  [View Full Report]
```

### 8.2. Email Service Integration

**Using SendGrid:**
```javascript
// backend/src/services/email.service.ts
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export const sendVerificationEmail = async (email, token, name) => {
  const msg = {
    to: email,
    from: 'noreply@yourdomain.com',
    templateId: 'd-xxxxx', // SendGrid template ID
    dynamicTemplateData: {
      first_name: name,
      verification_link: `${process.env.FRONTEND_URL}/auth/verify-email/${token}`
    }
  }
  await sgMail.send(msg)
}
```

**Scheduled Email (Monthly Report):**
```javascript
// Cron job: 0 0 1 * * (midnight on 1st of month)
import cron from 'node-cron'

cron.schedule('0 0 1 * *', async () => {
  const lastMonth = getLastMonth()
  const stats = await getSalesStats(lastMonth)
  const admins = await getAdminUsers()
  
  for (const admin of admins) {
    await sendMonthlyReport(admin.email, stats)
  }
})
```

---

## 9. Implementation Phases & Milestones

### Phase 1: Foundation (Week 1-2)
**Backend:**
- [ ] Setup Medusa project
- [ ] Configure PostgreSQL database
- [ ] Import products.json data (data migration script)
- [ ] Setup Redis cache
- [ ] Configure S3/MinIO for image storage
- [ ] Setup SendGrid email service

**Frontend:**
- [ ] Setup Next.js 14 project
- [ ] Configure TailwindCSS
- [ ] Create layout components (Header, Footer, Layout)
- [ ] Setup authentication context
- [ ] Implement routing structure

**Deliverable:** Basic project structure, data imported, authentication working

---

### Phase 2: Guest Features (Week 3-4)
**Frontend:**
- [ ] Homepage with hero, featured products, categories
- [ ] Product listing page with filters, sort, pagination
- [ ] Product detail page with image gallery, colors, reviews
- [ ] Search functionality
- [ ] Category pages
- [ ] Brand pages

**Backend:**
- [ ] Product search API (Meilisearch integration)
- [ ] Product filter/sort logic
- [ ] Review display API

**Deliverable:** Fully functional guest browsing experience

---

### Phase 3: User Features (Week 5-6)
**Frontend:**
- [ ] Registration & email verification
- [ ] Login & password reset
- [ ] User dashboard
- [ ] Profile management
- [ ] Shopping cart (persistent)
- [ ] Checkout flow (shipping, payment)
- [ ] Order history
- [ ] Order detail & cancellation
- [ ] Review submission

**Backend:**
- [ ] Custom auth APIs (register, verify, reset)
- [ ] Cart management
- [ ] Order creation & status management
- [ ] Review CRUD APIs
- [ ] Email notifications (order confirmation, status updates)

**Deliverable:** Complete user purchase flow

---

### Phase 4: Admin Features (Week 7-8)
**Frontend:**
- [ ] Admin dashboard overview
- [ ] Product management (CRUD)
- [ ] Category management
- [ ] Order management & status updates
- [ ] Customer management
- [ ] Review moderation
- [ ] Product suggestion management
- [ ] Statistics & reports

**Backend:**
- [ ] Admin APIs for all CRUD operations
- [ ] Order status workflow
- [ ] Review approval system
- [ ] Statistics aggregation
- [ ] Monthly report email cron job

**Deliverable:** Full admin panel functionality

---

### Phase 5: Chatbot (Week 9)
**Backend:**
- [ ] Setup FastAPI chatbot service
- [ ] Implement NLP parser (spaCy)
- [ ] Build query filter generator
- [ ] Integrate with product search
- [ ] Response generation

**Frontend:**
- [ ] Chatbot widget UI
- [ ] Chat interface
- [ ] Product cards in chat
- [ ] Session persistence

**Deliverable:** Working chatbot with product search

---

### Phase 6: Polish & Testing (Week 10-11)
- [ ] UI/UX refinements
- [ ] Mobile responsiveness
- [ ] Performance optimization
  - [ ] Image lazy loading
  - [ ] Code splitting
  - [ ] API response caching
- [ ] SEO optimization
  - [ ] Meta tags
  - [ ] Structured data
  - [ ] Sitemap
- [ ] Security audit
  - [ ] Input validation
  - [ ] SQL injection prevention
  - [ ] XSS prevention
  - [ ] CSRF protection
- [ ] Error handling & logging
- [ ] Unit & integration tests
- [ ] Load testing

**Deliverable:** Production-ready application

---

### Phase 7: Deployment & Launch (Week 12)
- [ ] Setup production environment
  - [ ] Vercel (frontend)
  - [ ] Railway/Render (backend)
  - [ ] Managed PostgreSQL
  - [ ] Redis Cloud
- [ ] Configure CI/CD pipeline
- [ ] Setup monitoring (Sentry, Vercel Analytics)
- [ ] Domain & SSL setup
- [ ] Final data migration
- [ ] User acceptance testing
- [ ] Launch!

---

## 10. Technical Decisions & Trade-offs

### 10.1. Why Medusa over Custom Backend?

**Pros:**
- ✅ Complete e-commerce engine out-of-box
- ✅ Admin API ready (saves 50+ hours)
- ✅ Payment gateway integrations (Stripe, PayPal)
- ✅ Shipping & tax calculation
- ✅ Multi-currency support
- ✅ Webhook system for events
- ✅ Plugin ecosystem
- ✅ Active community

**Cons:**
- ❌ Learning curve
- ❌ Some customization limits (can extend via plugins)
- ❌ Heavier than minimal custom API

**Alternative (Lighter):**
- Supabase (PostgreSQL + Auth + Storage) + Next.js API routes
- Pros: Simpler, faster to start, real-time features
- Cons: More manual work for e-commerce logic

**Recommendation:** Start with Medusa for production-grade features. If team prefers lighter stack, go Supabase + custom API.

---

### 10.2. Why Meilisearch over PostgreSQL Full-Text?

**Pros:**
- ✅ Typo-tolerant search
- ✅ Instant search (<50ms)
- ✅ Faceted search (filters)
- ✅ Highlight matching terms
- ✅ Easy to setup

**Cons:**
- ❌ Extra service to manage
- ❌ Data sync needed (webhook on product update)

**Alternative:**
- PostgreSQL full-text search with `tsvector`
- Pros: No extra service, simpler
- Cons: Slower, no typo tolerance

**Recommendation:** Use Meilisearch for better UX. If resources limited, PostgreSQL full-text is acceptable.

---

### 10.3. Why Rule-based Chatbot over AI Model?

**Pros:**
- ✅ Fast response (<100ms)
- ✅ Predictable results
- ✅ No model training needed
- ✅ Low cost (no API calls)
- ✅ Full control over responses

**Cons:**
- ❌ Limited to predefined patterns
- ❌ Can't handle complex natural language
- ❌ Manual synonym maintenance

**Alternative:**
- OpenAI GPT API for chat
- Pros: Natural conversation, handles edge cases
- Cons: Costs per request, slower, hallucination risk

**Recommendation:** Start rule-based. Add AI later if needed (can hybrid: rule-based router → GPT fallback).

---

### 10.4. Why Next.js over React SPA?

**Pros:**
- ✅ SEO-friendly (SSR/SSG)
- ✅ Better performance (automatic code splitting)
- ✅ Image optimization
- ✅ API routes (BFF pattern)
- ✅ File-based routing

**Cons:**
- ❌ More complex than CRA
- ❌ Server required (can't deploy to static hosting only)

**Alternative:**
- Vite + React SPA
- Pros: Simpler, faster dev server
- Cons: Poor SEO for product pages

**Recommendation:** Next.js for e-commerce (SEO critical).

---

## 11. Data Migration Script

### 11.1. Import products.json to Medusa

```javascript
// scripts/import-products.js
import { medusaClient } from './medusa-client.js'
import productsData from '../products.json'

async function importProducts() {
  console.log(`Importing ${productsData.length} products...`)
  
  // Step 1: Create brands as product categories
  const brands = [...new Set(productsData.map(p => p.brand).filter(Boolean))]
  const brandCategories = {}
  
  for (const brand of brands) {
    const category = await medusaClient.admin.productCategories.create({
      name: brand,
      handle: brand.toLowerCase().replace(/\s+/g, '-')
    })
    brandCategories[brand] = category.product_category.id
  }
  
  // Step 2: Import products
  for (const product of productsData) {
    try {
      // Clean price (handle null, 0, etc)
      let price = parseFloat(product.price)
      if (!price || price <= 0) price = 9.99 // default price
      
      // Fix image URLs (http → https, protocol-relative)
      let imageUrl = product.image_link
      if (imageUrl?.startsWith('//')) imageUrl = 'https:' + imageUrl
      else if (imageUrl?.startsWith('http:')) imageUrl = imageUrl.replace('http:', 'https:')
      
      // Create product
      const newProduct = await medusaClient.admin.products.create({
        title: product.name,
        subtitle: product.brand,
        description: product.description || '',
        handle: `${product.brand}-${product.name}`.toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
        status: 'published',
        thumbnail: imageUrl,
        metadata: {
          brand: product.brand,
          product_type: product.product_type,
          category: product.category,
          tag_list: product.tag_list || [],
          original_id: product.id,
          website_link: product.website_link,
          currency_original: product.currency
        },
        categories: product.brand && brandCategories[product.brand] 
          ? [{ id: brandCategories[product.brand] }] 
          : [],
        tags: (product.tag_list || []).map(tag => ({ value: tag }))
      })
      
      // Create variant (default)
      await medusaClient.admin.products.createVariant(newProduct.product.id, {
        title: 'Default',
        prices: [{ amount: Math.round(price * 100), currency_code: 'usd' }],
        manage_inventory: true,
        inventory_quantity: 100, // default stock
        options: []
      })
      
      // Add colors as separate table entries (custom logic)
      if (product.product_colors?.length) {
        for (const color of product.product_colors) {
          await addProductColor(newProduct.product.id, color)
        }
      }
      
      console.log(`✓ Imported: ${product.name}`)
    } catch (error) {
      console.error(`✗ Failed: ${product.name}`, error.message)
    }
  }
  
  console.log('Import complete!')
}

async function addProductColor(productId, color) {
  // Custom SQL insert into product_color table
  await db.query(`
    INSERT INTO product_color (id, product_id, hex_value, colour_name, created_at, updated_at)
    VALUES (gen_random_uuid(), $1, $2, $3, NOW(), NOW())
  `, [productId, color.hex_value, color.colour_name])
}

importProducts()
```

### 11.2. Seed Admin User

```javascript
// scripts/seed-admin.js
import { medusaClient } from './medusa-client.js'

async function seedAdmin() {
  await medusaClient.admin.users.create({
    email: 'admin@yourstore.com',
    password: 'admin123456', // CHANGE THIS!
    first_name: 'Admin',
    last_name: 'User',
    role: 'admin'
  })
  console.log('Admin user created!')
}

seedAdmin()
```

---

## 12. Security Considerations

### 12.1. Authentication Security
- ✅ Passwords hashed with bcrypt (cost factor ≥12)
- ✅ JWT tokens in httpOnly cookies (prevent XSS)
- ✅ CSRF protection via SameSite cookie + custom header
- ✅ Email verification required
- ✅ Password reset tokens expire in 1 hour
- ✅ Rate limiting on auth endpoints (5 attempts/15min)

### 12.2. API Security
- ✅ Input validation (Zod schemas)
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS prevention (sanitize user input, React auto-escapes)
- ✅ CORS configured (whitelist frontend domain)
- ✅ Rate limiting (100 req/min per IP)
- ✅ API authentication (JWT for customer, separate admin token)

### 12.3. Payment Security
- ✅ Stripe handles card data (PCI compliant)
- ✅ No card details stored in database
- ✅ Webhook signature verification
- ✅ HTTPS only

### 12.4. Data Privacy
- ✅ GDPR compliance considerations:
  - User can view their data
  - User can delete account (anonymize orders)
  - Clear privacy policy
- ✅ Email unsubscribe links
- ✅ Secure password reset flow

---

## 13. Performance Optimization

### 13.1. Frontend
- ✅ Next.js Image component (lazy load, WebP)
- ✅ Code splitting (dynamic imports)
- ✅ Static generation for product pages (ISR)
- ✅ Client-side caching (React Query)
- ✅ Debounced search input
- ✅ Virtual scrolling for long lists

### 13.2. Backend
- ✅ Redis caching:
  - Product list (5 min TTL)
  - Product detail (10 min TTL)
  - Category list (1 hour TTL)
- ✅ Database indexing:
  - product(id, status, product_type, brand)
  - product_review(product_id, status)
  - order(customer_id, status, created_at)
- ✅ Pagination (limit 24 per page)
- ✅ Connection pooling (pg pool size: 20)

### 13.3. Images
- ✅ Cloudinary / Imgix for resizing
- ✅ Serve WebP format
- ✅ Lazy loading below fold
- ✅ Thumbnail cache

---

## 14. Testing Strategy

### 14.1. Unit Tests
- ✅ Backend: API route handlers, business logic
- ✅ Frontend: Component logic, utility functions
- ✅ Tools: Jest, React Testing Library

### 14.2. Integration Tests
- ✅ API endpoint tests (Supertest)
- ✅ Database operations
- ✅ Email sending (mock SendGrid)

### 14.3. E2E Tests
- ✅ Critical flows:
  - User registration → verification → login
  - Product search → add to cart → checkout
  - Admin: Create product → view on frontend
- ✅ Tools: Playwright / Cypress

### 14.4. Manual Testing Checklist
- [ ] Cross-browser (Chrome, Firefox, Safari, Edge)
- [ ] Mobile responsive (iOS, Android)
- [ ] Accessibility (keyboard navigation, screen reader)
- [ ] Performance (Lighthouse score >90)

---

## 15. Deployment Architecture

```
                    ┌──────────────────┐
                    │   Cloudflare     │
                    │   (CDN + DDoS)   │
                    └────────┬─────────┘
                             │
                    ┌────────┴─────────┐
                    │                  │
            ┌───────▼────────┐  ┌──────▼───────┐
            │  Vercel        │  │  Railway     │
            │  (Frontend)    │  │  (Backend)   │
            │  Next.js       │  │  Medusa      │
            └───────┬────────┘  └──────┬───────┘
                    │                  │
                    │         ┌────────┴────────┐
                    │         │                 │
                    │    ┌────▼─────┐    ┌─────▼──────┐
                    │    │PostgreSQL│    │   Redis    │
                    │    │(Managed) │    │  (Cloud)   │
                    │    └──────────┘    └────────────┘
                    │
              ┌─────┴─────┐
              │           │
       ┌──────▼─────┐  ┌──▼────────┐
       │Meilisearch │  │  Chatbot  │
       │  (Cloud)   │  │ (Railway) │
       └────────────┘  └───────────┘
```

### Hosting Providers
- **Frontend**: Vercel (auto preview deploys, edge functions)
- **Backend**: Railway / Render (Docker containers)
- **Database**: Supabase / Neon / Railway Postgres
- **Redis**: Upstash / Redis Cloud
- **Search**: Meilisearch Cloud
- **Storage**: AWS S3 / Cloudflare R2

### Environment Variables
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=https://api.yourstore.com
NEXT_PUBLIC_STRIPE_KEY=pk_live_xxx
NEXT_PUBLIC_CHATBOT_URL=https://chatbot.yourstore.com

# Backend
DATABASE_URL=postgresql://user:pass@host:5432/db
REDIS_URL=redis://host:6379
JWT_SECRET=your-secret-key-here
STRIPE_SECRET_KEY=sk_live_xxx
SENDGRID_API_KEY=SG.xxx
S3_BUCKET=your-bucket
S3_ACCESS_KEY=xxx
S3_SECRET_KEY=xxx
MEILISEARCH_HOST=https://search.yourstore.com
MEILISEARCH_API_KEY=xxx
FRONTEND_URL=https://yourstore.com
```

---

## 16. Monitoring & Maintenance

### 16.1. Error Tracking
- **Sentry**: Frontend + backend error monitoring
- **Alerts**: Slack notifications for critical errors

### 16.2. Performance Monitoring
- **Vercel Analytics**: Frontend performance
- **New Relic / Datadog**: Backend APM
- **Uptime monitoring**: UptimeRobot / Pingdom

### 16.3. Logs
- **Frontend**: Vercel logs
- **Backend**: Railway/Render logs → aggregated in LogDNA / Papertrail

### 16.4. Backups
- **Database**: Daily automated backups (7 day retention)
- **File storage**: S3 versioning enabled

### 16.5. Maintenance Tasks
- **Weekly**: Review error logs, check uptime
- **Monthly**: Update dependencies, security patches
- **Quarterly**: Performance audit, database optimization

---

## 17. Future Enhancements (Post-Launch)

### 17.1. Features
- [ ] Wishlist / Favorites
- [ ] Product comparison
- [ ] Advanced filters (skin type, occasion)
- [ ] Virtual try-on (AR)
- [ ] Loyalty program / points
- [ ] Gift cards
- [ ] Subscription boxes
- [ ] Multi-language support
- [ ] Multi-currency
- [ ] Social login (Google, Facebook)
- [ ] Live chat with admin
- [ ] Push notifications
- [ ] Mobile app (React Native)

### 17.2. Technical
- [ ] GraphQL API (for mobile app)
- [ ] Elasticsearch (advanced search analytics)
- [ ] AI chatbot upgrade (GPT integration)
- [ ] Personalized recommendations (ML model)
- [ ] A/B testing framework
- [ ] Advanced analytics dashboard

---

## 18. Budget Estimation

### 18.1. Development Time (Frontend-focused team)

| Phase | Hours | Cost (@ $50/hr) |
|-------|-------|-----------------|
| Phase 1: Foundation | 80h | $4,000 |
| Phase 2: Guest Features | 100h | $5,000 |
| Phase 3: User Features | 120h | $6,000 |
| Phase 4: Admin Features | 100h | $5,000 |
| Phase 5: Chatbot | 60h | $3,000 |
| Phase 6: Polish & Testing | 80h | $4,000 |
| Phase 7: Deployment | 20h | $1,000 |
| **Total** | **560h** | **$28,000** |

### 18.2. Monthly Operational Costs

| Service | Tier | Cost/month |
|---------|------|------------|
| Vercel | Pro | $20 |
| Railway (Backend + DB) | Hobby | $5 |
| PostgreSQL (Managed) | 1GB | $15 |
| Redis Cloud | 30MB | $0 (free) |
| Meilisearch Cloud | Starter | $0 (free) → $29 (growth) |
| S3 / Cloudflare R2 | Pay-as-you-go | ~$5 |
| SendGrid | Essentials | $20 (40k emails) |
| Sentry | Developer | $0 (free) → $26 (team) |
| Stripe | Pay-per-transaction | 2.9% + $0.30 |
| **Total (Startup)** | | **~$65-90/month** |
| **Total (Growth)** | | **~$150-200/month** |

---

## 19. Quick Start Commands

### 19.1. Backend (Medusa)

```bash
# Install Medusa CLI
npm install -g @medusajs/medusa-cli

# Create project
medusa new my-medusa-store

# Install dependencies
cd my-medusa-store && npm install

# Configure .env
DATABASE_URL=postgresql://user:pass@localhost:5432/medusa
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
COOKIE_SECRET=your-cookie-secret

# Run migrations
medusa migrations run

# Seed data (optional)
medusa seed --seed-file=./data/seed.json

# Start server
npm run dev
# Medusa runs on http://localhost:9000
```

### 19.2. Frontend (Next.js)

```bash
# Create Next.js app
npx create-next-app@latest my-store-frontend --typescript --tailwind --app

# Install dependencies
cd my-store-frontend
npm install @tanstack/react-query zustand react-hook-form zod
npm install @stripe/stripe-js
npm install next-intl

# Configure .env.local
NEXT_PUBLIC_API_URL=http://localhost:9000
NEXT_PUBLIC_STRIPE_KEY=pk_test_xxx

# Run dev server
npm run dev
# Next.js runs on http://localhost:3000
```

### 19.3. Chatbot Service

```bash
# Create Python project
mkdir chatbot-service && cd chatbot-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn spacy asyncpg meilisearch-python-async redis

# Download Vietnamese spaCy model
python -m spacy download vi_core_news_lg

# Create main.py (FastAPI app)
# ... (see chatbot implementation)

# Run server
uvicorn main:app --reload --port 8001
# Chatbot API runs on http://localhost:8001
```

### 19.4. Database Setup

```bash
# Install PostgreSQL (Docker)
docker run --name medusa-postgres \
  -e POSTGRES_USER=medusa \
  -e POSTGRES_PASSWORD=medusa \
  -e POSTGRES_DB=medusa \
  -p 5432:5432 \
  -d postgres:15

# Install Redis (Docker)
docker run --name medusa-redis \
  -p 6379:6379 \
  -d redis:7

# Install Meilisearch (Docker)
docker run --name meilisearch \
  -p 7700:7700 \
  -e MEILI_MASTER_KEY=your-master-key \
  -d getmeili/meilisearch:latest
```

---

## 20. Conclusion & Recommendations

### 20.1. Final Architecture Choice

**Recommended Stack:**
```
Frontend:  Next.js 14 + TailwindCSS + React Query
Backend:   Medusa 2.0 (Node.js)
Database:  PostgreSQL 15
Cache:     Redis
Search:    Meilisearch
Chatbot:   FastAPI + spaCy (rule-based)
Hosting:   Vercel (FE) + Railway (BE)
Payments:  Stripe
Email:     SendGrid
```

**Why this stack:**
- ✅ Frontend-focused: Spend 70% time on UI/UX, 30% on backend
- ✅ Production-ready: Medusa handles complex e-commerce logic
- ✅ Scalable: Can handle 10k+ products, 1k+ concurrent users
- ✅ Cost-effective: ~$65/month to start
- ✅ Fast to market: 10-12 weeks for MVP

### 20.2. Alternative (Lighter Stack)

If Medusa feels too heavy:
```
Frontend:  Next.js 14
Backend:   Supabase (PostgreSQL + Auth + Storage + Realtime)
API:       Next.js API Routes + tRPC
Search:    PostgreSQL full-text + pg_trgm extension
Chatbot:   Same (FastAPI + spaCy)
Payments:  Stripe Checkout (hosted)
```

**Trade-offs:**
- ✅ Simpler setup, faster initial development
- ✅ Real-time features out-of-box
- ❌ More manual e-commerce logic (cart, orders, inventory)
- ❌ No admin UI (need to build from scratch)

### 20.3. Next Steps

1. **Choose stack** based on team skills (Medusa vs Supabase)
2. **Setup development environment** (follow Quick Start Commands)
3. **Import product data** (run migration script)
4. **Start with Phase 1** (Foundation)
5. **Iterate weekly** with user feedback

### 20.4. Success Metrics

**Technical KPIs:**
- Page load time: <2s (desktop), <3s (mobile)
- API response time: <200ms (p95)
- Search response time: <50ms
- Uptime: >99.9%

**Business KPIs:**
- Conversion rate: >2%
- Cart abandonment: <70%
- Checkout completion: >60%
- Customer satisfaction: >4.5/5

---

## 21. Tài liệu Tham khảo

### 21.1. Documentation Links

- **Medusa**: https://docs.medusajs.com
- **Next.js**: https://nextjs.org/docs
- **TailwindCSS**: https://tailwindcss.com/docs
- **React Query**: https://tanstack.com/query/latest/docs
- **Stripe**: https://stripe.com/docs/payments
- **Meilisearch**: https://www.meilisearch.com/docs
- **FastAPI**: https://fastapi.tiangolo.com
- **spaCy**: https://spacy.io/usage

### 21.2. Learning Resources

- **E-commerce Best Practices**: https://baymard.com/blog
- **UI/UX Inspiration**: https://dribbble.com/tags/ecommerce
- **Performance**: https://web.dev/performance
- **Accessibility**: https://www.a11yproject.com

---

**Document Version**: 1.0  
**Last Updated**: January 2024  
**Author**: System Design Document  
**Status**: Ready for Implementation

---

Tài liệu này cung cấp đầy đủ kiến trúc hệ thống, database schema, API endpoints, UI structure (dạng cây), chatbot design, và hướng dẫn triển khai chi tiết cho dự án website bán mỹ phẩm trang điểm của bạn. Tất cả đã được tối ưu cho frontend-focused team với backend sử dụng open-source (Medusa) để tiết kiệm thời gian phát triển.

Chúc bạn triển khai dự án thành công! 🚀

