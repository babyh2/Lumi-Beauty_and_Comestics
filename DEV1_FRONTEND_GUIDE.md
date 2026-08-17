# DEV 1 - Frontend Core & Layout
**Tên:** Frontend Lead - UI Foundation & Public Pages

---

## 🎯 Trách Nhiệm Chính
- Layout components (Header, Footer, Navigation)
- UI base components (Button, Input, Card, Modal, etc.)
- Public pages (Homepage, Products, Search, Categories, Brands)
- Authentication pages (Login, Register, Password Reset)

---

## 📋 Phase 1: Foundation & Layout (Week 1-2)
**Mục tiêu:** Tạo nền tảng UI và layout cơ bản

### 1.1 Setup Dependencies
```bash
cd lumi-frontend
npm install zustand @tanstack/react-query react-hook-form zod @headlessui/react @heroicons/react next-intl axios date-fns clsx tailwind-merge
```

### 1.2 Layout Components
**Folder:** `src/components/layout/`

#### Files cần tạo:
- [ ] `Header.tsx` - Header chính với logo, search bar, cart icon, auth buttons
- [ ] `Footer.tsx` - Footer với links, newsletter signup, social icons
- [ ] `MainNav.tsx` - Navigation chính (Categories, Brands dropdown)
- [ ] `Sidebar.tsx` - Sidebar base component (dùng cho filters)

**Yêu cầu:**
- Header sticky, backdrop blur khi scroll
- Responsive mobile menu (hamburger)
- Search bar với debounce
- Cart icon hiển thị số lượng items (từ Zustand store)
- Auth buttons: Login/Register hoặc User avatar + dropdown

**Props interfaces:**
```typescript
// Header.tsx
interface HeaderProps {
  transparent?: boolean;
}

// MainNav.tsx
interface MainNavProps {
  categories: Category[];
  brands: Brand[];
}
```

### 1.3 UI Base Components
**Folder:** `src/components/ui/`

#### Files cần tạo:
- [ ] `Button.tsx` - Primary, secondary, ghost variants + sizes
- [ ] `Input.tsx` - Text input với label, error states
- [ ] `Card.tsx` - Card container với shadow warm
- [ ] `Modal.tsx` - Modal dialog (dùng Headless UI)
- [ ] `Badge.tsx` - Badge/tag component
- [ ] `Spinner.tsx` - Loading spinner animation
- [ ] `Dropdown.tsx` - Dropdown menu (Headless UI)
- [ ] `Tabs.tsx` - Tabs component
- [ ] `Alert.tsx` - Alert/notification component

**Design system:**
- Colors: Dùng theme từ `tailwind.config.ts` (amber, paper, ink)
- Font: Display serif cho headings, sans cho body
- Border radius: `rounded-lg` hoặc `rounded-card`
- Shadows: `shadow-warm`, `shadow-warm-lg`

**Example Button:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}
```

### 1.4 Root Layout
**File:** `src/app/layout.tsx`

- [ ] Update layout với React Query Provider
- [ ] Thêm font display serif (DM Serif Display hoặc Fraunces)
- [ ] Setup metadata (title, description, OG tags)

```typescript
// Thêm Provider wrapper
<QueryClientProvider client={queryClient}>
  <html lang="en">
    <body>{children}</body>
  </html>
</QueryClientProvider>
```

---

## 📋 Phase 2: Public Pages (Week 3-4)
**Mục tiêu:** Build các trang public cho guest users

### 2.1 Homepage
**File:** `src/app/(public)/page.tsx`

#### Components trong page:
- [ ] Hero section với carousel
- [ ] Featured products section (ProductGrid)
- [ ] Shop by category (category tiles)
- [ ] Shop by brand (brand carousel)

**Data fetching:**
```typescript
// Server Component - fetch featured products
const featuredProducts = await fetch(`${API_URL}/api/products/featured`);
```

### 2.2 Product Listing Page
**File:** `src/app/(public)/products/page.tsx`

**Components cần tạo:**
- [ ] `src/components/product/ProductGrid.tsx` - Grid layout responsive
- [ ] `src/components/product/ProductCard.tsx` - Product card với image, name, price, rating
- [ ] `src/components/filters/FilterSidebar.tsx` - Sidebar filters
- [ ] `src/components/filters/PriceRangeSlider.tsx` - Dual thumb slider
- [ ] `src/components/filters/ColorFilter.tsx` - Color swatches filter
- [ ] `src/components/filters/BrandFilter.tsx` - Brand checkbox list
- [ ] `src/components/filters/RatingFilter.tsx` - Star rating filter

**Features:**
- [ ] Pagination
- [ ] Sort dropdown (newest, price, rating)
- [ ] Grid/List view toggle
- [ ] Filter state management (URL search params)

**URL params:**
```typescript
// /products?brand=maybelline&price_max=50&sort=price_low&page=2
const searchParams = useSearchParams();
```

### 2.3 Product Detail Page
**File:** `src/app/(public)/products/[slug]/page.tsx`

**Components cần tạo:**
- [ ] `src/components/product/ProductDetail.tsx` - Main product info
- [ ] `src/components/product/ProductImageGallery.tsx` - Image gallery với thumbnails + lightbox
- [ ] `src/components/product/ColorSelector.tsx` - Color variant selector
- [ ] `src/components/product/QuantitySelector.tsx` - +/- quantity selector
- [ ] `src/components/product/ProductReviews.tsx` - Reviews list + rating summary

**Features:**
- [ ] Add to cart (Zustand store)
- [ ] Breadcrumbs navigation
- [ ] Related products carousel
- [ ] Tabs: Description | Ingredients | Reviews
- [ ] Share buttons (social media)

### 2.4 Search Page
**File:** `src/app/(public)/search/page.tsx`

**Features:**
- [ ] Search input với autofocus
- [ ] Real-time search với debounce
- [ ] Highlight matching terms
- [ ] Recent searches (localStorage)
- [ ] "No results" state với suggestions

### 2.5 Category & Brand Pages
**Files:**
- `src/app/(public)/categories/[slug]/page.tsx`
- `src/app/(public)/brands/[slug]/page.tsx`

**Features:**
- [ ] Category/brand banner header
- [ ] Product listing (reuse ProductGrid)
- [ ] Filters (reuse FilterSidebar)

---

## 📋 Phase 3: Authentication Pages (Week 5)
**Mục tiêu:** Build auth flow

### 3.1 Authentication Forms
**Folder:** `src/components/forms/`

#### Files cần tạo:
- [ ] `LoginForm.tsx` - Email + password, remember me
- [ ] `RegisterForm.tsx` - Multi-field registration
- [ ] `ForgotPasswordForm.tsx` - Email input
- [ ] `ResetPasswordForm.tsx` - New password input

**Form validation:** Dùng `react-hook-form` + `zod`

**Example schema:**
```typescript
const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be 8+ characters'),
  remember: z.boolean().optional(),
});
```

### 3.2 Auth Pages
**Files:**
- [ ] `src/app/(public)/auth/login/page.tsx`
- [ ] `src/app/(public)/auth/register/page.tsx`
- [ ] `src/app/(public)/auth/forgot-password/page.tsx`
- [ ] `src/app/(public)/auth/reset-password/[token]/page.tsx`
- [ ] `src/app/(public)/auth/verify-email/[token]/page.tsx`

**Features:**
- [ ] Form submission với loading states
- [ ] Error handling và display
- [ ] Success messages
- [ ] Redirect after login (useRouter)
- [ ] Social auth buttons (optional)

### 3.3 Public Layout
**File:** `src/app/(public)/layout.tsx`

```typescript
export default function PublicLayout({ children }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <ChatWidget /> {/* Floating chatbot */}
    </>
  );
}
```

---

## 📋 Phase 4: Chatbot Widget (Week 6)
**Mục tiêu:** Chatbot floating widget

### 4.1 Chatbot Components
**Folder:** `src/components/chatbot/`

#### Files cần tạo:
- [ ] `ChatWidget.tsx` - Floating widget (collapsed/expanded)
- [ ] `ChatMessage.tsx` - Message bubble (user/bot)
- [ ] `ChatInput.tsx` - Input với send button
- [ ] `ProductCardMini.tsx` - Mini product card trong chat

**Features:**
- [ ] Toggle open/close
- [ ] Message history (session storage)
- [ ] Product suggestions trong chat
- [ ] "Add to cart" từ chat
- [ ] Typing indicator

**API integration:**
```typescript
POST /api/chatbot/query
Body: { message, session_id }
Response: { intent, response_text, products[] }
```

---

## 🔧 Technical Requirements

### State Management
```typescript
// Dùng Zustand stores đã có
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

// Example: Add to cart
const { addItem } = useCartStore();
addItem({
  variant_id,
  product_id,
  title,
  thumbnail,
  quantity,
  unit_price,
});
```

### Data Fetching
```typescript
// Server Components - fetch directly
const products = await fetch(`${API_URL}/api/products/featured`);

// Client Components - use React Query
const { data, isLoading } = useQuery({
  queryKey: ['products', filters],
  queryFn: () => api.get('/api/products/search', filters),
});
```

### Image Optimization
```typescript
// Dùng Next.js Image component
import Image from 'next/image';

<Image
  src={fixImageUrl(product.thumbnail)}
  alt={product.title}
  width={400}
  height={400}
  className="object-cover"
/>
```

---

## 🎨 Design Guidelines

### Colors
- Background: `bg-paper` (#F6F1E8)
- Surface: `bg-paper-light` (#FBF7EF) hoặc `bg-white`
- Accent: `bg-amber` (#C8853F), hover: `bg-amber-hover`
- Text: `text-ink` (#1F2421), muted: `text-ink-muted`
- Border: `border-border` (#E2D9C8)

### Typography
```typescript
// Headings - display serif, bold
<h1 className="font-display text-4xl font-bold tracking-tight text-ink">
  Discover Your <em className="text-amber not-italic">Perfect</em> Look
</h1>

// Body - sans serif
<p className="font-sans text-base text-ink-muted">Description...</p>
```

### Components Style
```typescript
// Button primary
<button className="bg-amber hover:bg-amber-hover text-white px-6 py-3 rounded-lg font-medium transition-colors">
  Shop Now
</button>

// Card
<div className="bg-white border border-border rounded-card shadow-warm p-6">
  {children}
</div>
```

---

## 📦 Deliverables

### Phase 1 (Week 1-2)
- ✅ Layout components (Header, Footer, MainNav)
- ✅ UI base components (9 components)
- ✅ Root layout với React Query

### Phase 2 (Week 3-4)
- ✅ Homepage hoàn chỉnh
- ✅ Product listing với filters
- ✅ Product detail page
- ✅ Search page
- ✅ Category/Brand pages

### Phase 3 (Week 5)
- ✅ Authentication forms (4 forms)
- ✅ Auth pages (5 pages)
- ✅ Public layout

### Phase 4 (Week 6)
- ✅ Chatbot widget hoàn chỉnh

---

## 🧪 Testing Checklist

- [ ] Desktop responsive (1920px, 1440px, 1280px)
- [ ] Tablet responsive (768px, 1024px)
- [ ] Mobile responsive (375px, 414px)
- [ ] Dark mode support (optional)
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Accessibility (keyboard navigation, ARIA labels)

---

## 🚀 Git Workflow

### Branch naming
```bash
git checkout -b feature/layout-components
git checkout -b feature/product-pages
git checkout -b feature/auth-pages
git checkout -b feature/chatbot-widget
```

### Commit convention
```bash
git commit -m "feat: add Header component with sticky behavior"
git commit -m "feat: add ProductCard component"
git commit -m "fix: fix mobile menu toggle"
git commit -m "style: update button hover animation"
```

### Pull Request
- **Phase 1 PR:** "Frontend Foundation - Layout & UI Components"
- **Phase 2 PR:** "Public Pages - Homepage & Products"
- **Phase 3 PR:** "Authentication Flow"
- **Phase 4 PR:** "Chatbot Widget"

---

## 📞 Communication

**Daily standup:** Report progress, blockers
**Code review:** Request review từ Dev 2 hoặc Dev 3
**Merge conflicts:** Resolve sớm, không đợi cuối phase

**Slack channels:**
- `#frontend-dev` - General frontend discussion
- `#code-review` - PR reviews
- `#design-questions` - Design clarifications
