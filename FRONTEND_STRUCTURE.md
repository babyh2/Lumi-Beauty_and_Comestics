# Cấu trúc Thư mục Frontend - Lumi Beauty & Cosmetics

## Workspace Structure

```text
apps/
├── storefront/  # Customer-facing Next.js application
├── admin/       # Admin application; feature work begins in Phase 4
packages/
└── shared/      # Explicitly shared cross-app modules only
```

- Use root `package.json` scripts to install, build, lint, and start workspace apps.
- `@/*` remains app-local. Cross-app modules must be exported intentionally from `@lumi/shared`.
- Do not add storefront-specific services, stores, pages, or product data to `packages/shared`.

## Storefront Structure

Cấu trúc frontend storefront được tổ chức theo Next.js 14 App Router với TypeScript và TailwindCSS.

## Cấu trúc Chi tiết

```
lumi-frontend/
├── public/
│   ├── fonts/              # Custom fonts
│   ├── icons/              # SVG icons, favicon
│   └── images/             # Static images, logos
│
├── src/
│   ├── app/                # Next.js App Router (pages & layouts)
│   │   ├── (public)/       # Guest-accessible routes
│   │   │   ├── page.tsx                    # Homepage
│   │   │   ├── layout.tsx                  # Public layout
│   │   │   ├── products/
│   │   │   │   ├── page.tsx                # Product listing
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Product detail
│   │   │   ├── search/
│   │   │   │   └── page.tsx                # Search results
│   │   │   ├── categories/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx            # Category page
│   │   │   └── brands/
│   │   │       └── [slug]/
│   │   │           └── page.tsx            # Brand page
│   │   │
│   │   ├── auth/           # Authentication routes
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── verify-email/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── reset-password/
│   │   │       └── page.tsx
│   │   │
│   │   ├── account/        # Customer dashboard (protected)
│   │   │   ├── layout.tsx                  # Account layout with sidebar
│   │   │   ├── page.tsx                    # Dashboard overview
│   │   │   ├── profile/
│   │   │   │   └── page.tsx                # Profile settings
│   │   │   ├── orders/
│   │   │   │   ├── page.tsx                # Order history
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Order detail
│   │   │   ├── reviews/
│   │   │   │   └── page.tsx                # My reviews
│   │   │   └── suggestions/
│   │   │       └── page.tsx                # Product suggestions
│   │   │
│   │   ├── cart/
│   │   │   └── page.tsx                    # Shopping cart
│   │   │
│   │   ├── wishlist/
│   │   │   └── page.tsx                    # Wishlist (optional)
│   │   │
│   │   ├── checkout/       # Checkout flow (protected)
│   │   │   ├── shipping/
│   │   │   │   └── page.tsx                # Shipping info
│   │   │   ├── payment/
│   │   │   │   └── page.tsx                # Payment
│   │   │   └── confirmation/
│   │   │       └── page.tsx                # Order confirmation
│   │   │
│   │   ├── admin/          # Admin dashboard (protected)
│   │   │   ├── layout.tsx                  # Admin layout
│   │   │   ├── page.tsx                    # Admin overview
│   │   │   ├── products/
│   │   │   │   ├── list/
│   │   │   │   │   └── page.tsx            # Product list
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx            # Create product
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx        # Edit product
│   │   │   ├── categories/
│   │   │   │   └── page.tsx                # Category management
│   │   │   ├── orders/
│   │   │   │   ├── list/
│   │   │   │   │   └── page.tsx            # Orders list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Order detail & actions
│   │   │   ├── customers/
│   │   │   │   ├── list/
│   │   │   │   │   └── page.tsx            # Customers list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx            # Customer detail
│   │   │   ├── reviews/
│   │   │   │   └── page.tsx                # Review moderation
│   │   │   ├── suggestions/
│   │   │   │   └── page.tsx                # Product suggestions
│   │   │   ├── statistics/
│   │   │   │   ├── overview/
│   │   │   │   │   └── page.tsx            # Dashboard
│   │   │   │   ├── sales/
│   │   │   │   │   └── page.tsx            # Sales reports
│   │   │   │   └── products/
│   │   │   │       └── page.tsx            # Product analytics
│   │   │   └── settings/
│   │   │       └── page.tsx                # System settings
│   │   │
│   │   ├── api/            # API routes (BFF pattern)
│   │   │   ├── auth/
│   │   │   │   ├── register/
│   │   │   │   ├── verify-email/
│   │   │   │   ├── forgot-password/
│   │   │   │   └── reset-password/
│   │   │   ├── products/
│   │   │   │   ├── search/
│   │   │   │   ├── filters/
│   │   │   │   └── [id]/
│   │   │   │       └── reviews/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   ├── reviews/
│   │   │   ├── suggestions/
│   │   │   ├── chatbot/
│   │   │   │   └── query/
│   │   │   └── admin/
│   │   │       ├── products/
│   │   │       ├── orders/
│   │   │       ├── customers/
│   │   │       ├── reviews/
│   │   │       ├── suggestions/
│   │   │       └── statistics/
│   │   │
│   │   ├── layout.tsx      # Root layout
│   │   └── globals.css     # Global styles
│   │
│   ├── components/         # React components
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Site header
│   │   │   ├── Footer.tsx              # Site footer
│   │   │   ├── MainNav.tsx             # Main navigation
│   │   │   ├── Sidebar.tsx             # Account/Admin sidebar
│   │   │   └── Breadcrumb.tsx          # Breadcrumb navigation
│   │   │
│   │   ├── common/
│   │   │   ├── Button.tsx              # Button component
│   │   │   ├── Input.tsx               # Input field
│   │   │   ├── Select.tsx              # Select dropdown
│   │   │   ├── Modal.tsx               # Modal dialog
│   │   │   ├── Tabs.tsx                # Tab panel
│   │   │   ├── Pagination.tsx          # Pagination
│   │   │   ├── Spinner.tsx             # Loading spinner
│   │   │   ├── Badge.tsx               # Badge/Tag
│   │   │   ├── Avatar.tsx              # User avatar
│   │   │   └── Toast.tsx               # Toast notifications
│   │   │
│   │   ├── product/
│   │   │   ├── ProductCard.tsx         # Product card in grid
│   │   │   ├── ProductGrid.tsx         # Product grid layout
│   │   │   ├── ProductImageGallery.tsx # Image gallery with zoom
│   │   │   ├── ProductInfo.tsx         # Product details
│   │   │   ├── ColorSelector.tsx       # Color swatches
│   │   │   ├── QuantitySelector.tsx    # +/- quantity
│   │   │   ├── AddToCartButton.tsx     # Add to cart
│   │   │   ├── ProductFilters.tsx      # Filter sidebar
│   │   │   ├── FilterSidebar.tsx       # Filter container
│   │   │   ├── BrandFilter.tsx         # Brand checkbox list
│   │   │   ├── CategoryFilter.tsx      # Category filter
│   │   │   ├── PriceRangeSlider.tsx    # Price range slider
│   │   │   ├── RatingFilter.tsx        # Star rating filter
│   │   │   ├── ColorFilter.tsx         # Color swatches filter
│   │   │   ├── TagFilter.tsx           # Tag chips
│   │   │   ├── SortDropdown.tsx        # Sort options
│   │   │   ├── ReviewList.tsx          # Customer reviews list
│   │   │   ├── ReviewCard.tsx          # Single review
│   │   │   ├── ReviewForm.tsx          # Write review
│   │   │   └── RelatedProducts.tsx     # Related products carousel
│   │   │
│   │   ├── cart/
│   │   │   ├── CartItem.tsx            # Cart item row
│   │   │   ├── CartSummary.tsx         # Order summary
│   │   │   ├── CartButton.tsx          # Cart icon + count
│   │   │   └── MiniCart.tsx            # Dropdown mini cart
│   │   │
│   │   ├── checkout/
│   │   │   ├── ShippingForm.tsx        # Shipping address form
│   │   │   ├── PaymentForm.tsx         # Payment method form
│   │   │   ├── OrderSummary.tsx        # Checkout summary
│   │   │   └── StepIndicator.tsx       # Checkout steps
│   │   │
│   │   ├── account/
│   │   │   ├── AccountNav.tsx          # Account sidebar nav
│   │   │   ├── ProfileForm.tsx         # Profile edit form
│   │   │   ├── PasswordForm.tsx        # Change password
│   │   │   ├── OrderCard.tsx           # Order card in list
│   │   │   ├── OrderStatusBadge.tsx    # Order status
│   │   │   ├── OrderTimeline.tsx       # Order status timeline
│   │   │   ├── DashboardStats.tsx      # Quick stats cards
│   │   │   └── SuggestionForm.tsx      # Product suggestion form
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminNav.tsx            # Admin sidebar nav
│   │   │   ├── StatsCard.tsx           # Statistics card
│   │   │   ├── DataTable.tsx           # Reusable data table
│   │   │   ├── ProductForm.tsx         # Product create/edit
│   │   │   ├── OrderActions.tsx        # Order action buttons
│   │   │   ├── CustomerDetail.tsx      # Customer info panel
│   │   │   ├── ReviewModerationCard.tsx # Review approval
│   │   │   ├── SuggestionCard.tsx      # Suggestion review
│   │   │   ├── RevenueChart.tsx        # Revenue chart
│   │   │   ├── SalesChart.tsx          # Sales chart
│   │   │   └── ActivityLog.tsx         # Admin activity log
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx           # Login form
│   │   │   ├── RegisterForm.tsx        # Registration form
│   │   │   ├── ForgotPasswordForm.tsx  # Forgot password
│   │   │   └── ResetPasswordForm.tsx   # Reset password
│   │   │
│   │   ├── category/
│   │   │   ├── CategoryGrid.tsx        # Category tiles
│   │   │   └── CategoryCard.tsx        # Single category card
│   │   │
│   │   ├── brand/
│   │   │   ├── BrandCarousel.tsx       # Brand logo carousel
│   │   │   └── BrandCard.tsx           # Single brand card
│   │   │
│   │   └── chatbot/
│   │       ├── ChatbotWidget.tsx       # Floating chat button
│   │       ├── ChatWindow.tsx          # Chat interface
│   │       ├── ChatMessage.tsx         # Single message
│   │       ├── ChatInput.tsx           # Message input
│   │       └── ChatProductCard.tsx     # Product card in chat
│   │
│   ├── hooks/              # Custom React hooks
│   │   ├── useDebounce.ts              # Debounce hook
│   │   ├── useAuth.ts                  # Authentication hook
│   │   ├── useCart.ts                  # Cart operations
│   │   ├── useProducts.ts              # Product queries
│   │   ├── useOrders.ts                # Order queries
│   │   ├── useReviews.ts               # Review operations
│   │   ├── useSearch.ts                # Search functionality
│   │   ├── useFilters.ts               # Filter state
│   │   ├── usePagination.ts            # Pagination logic
│   │   ├── useLocalStorage.ts          # LocalStorage sync
│   │   └── useMediaQuery.ts            # Responsive breakpoints
│   │
│   ├── services/           # API service layer
│   │   ├── api.ts                      # Base API client (axios)
│   │   ├── auth.service.ts             # Auth APIs
│   │   ├── product.service.ts          # Product APIs
│   │   ├── cart.service.ts             # Cart APIs
│   │   ├── order.service.ts            # Order APIs
│   │   ├── review.service.ts           # Review APIs
│   │   ├── user.service.ts             # User profile APIs
│   │   ├── admin.service.ts            # Admin APIs
│   │   ├── chatbot.service.ts          # Chatbot APIs
│   │   └── analytics.service.ts        # Analytics tracking
│   │
│   ├── store/              # State management (Zustand)
│   │   ├── authStore.ts                # Auth state
│   │   ├── cartStore.ts                # Cart state
│   │   ├── uiStore.ts                  # UI state (modals, toasts)
│   │   └── chatStore.ts                # Chatbot state
│   │
│   ├── types/              # TypeScript types
│   │   ├── api.ts                      # API response types
│   │   ├── product.ts                  # Product types
│   │   ├── user.ts                     # User/Customer types
│   │   ├── order.ts                    # Order types
│   │   ├── cart.ts                     # Cart types
│   │   ├── review.ts                   # Review types
│   │   ├── category.ts                 # Category types
│   │   ├── brand.ts                    # Brand types
│   │   └── common.ts                   # Common utility types
│   │
│   ├── lib/                # Utility libraries
│   │   ├── api-client.ts               # API client instance
│   │   ├── constants.ts                # App constants
│   │   └── utils.ts                    # Utility functions
│   │
│   ├── utils/              # Utility functions
│   │   ├── format.ts                   # Formatting (price, date)
│   │   ├── validation.ts               # Validation helpers
│   │   ├── url.ts                      # URL helpers
│   │   ├── storage.ts                  # localStorage wrapper
│   │   └── color.ts                    # Color utilities
│   │
│   ├── schemas/            # Zod validation schemas
│   │   ├── auth.schema.ts              # Auth validation
│   │   ├── product.schema.ts           # Product validation
│   │   ├── order.schema.ts             # Order validation
│   │   ├── review.schema.ts            # Review validation
│   │   └── user.schema.ts              # User profile validation
│   │
│   ├── config/             # Configuration
│   │   ├── api.config.ts               # API endpoints
│   │   ├── routes.config.ts            # App routes
│   │   └── stripe.config.ts            # Stripe config
│   │
│   ├── contexts/           # React Context providers
│   │   ├── AuthContext.tsx             # Auth context
│   │   ├── CartContext.tsx             # Cart context
│   │   └── ThemeContext.tsx            # Theme context
│   │
│   ├── middleware/         # Next.js middleware utilities
│   │   └── auth.middleware.ts          # Auth middleware helpers
│   │
│   └── styles/             # Additional styles
│       ├── components.css              # Component-specific styles
│       └── utilities.css               # Utility classes
│
├── .env.example            # Environment variables template
├── .env.local              # Local environment (gitignored)
├── .gitignore
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── package.json
└── README.md
```

## Nguyên tắc Tổ chức

### 1. App Router (src/app)
- Mỗi folder trong `app/` là một route
- `page.tsx` = page component
- `layout.tsx` = layout wrapper
- `loading.tsx` = loading UI
- `error.tsx` = error boundary
- Sử dụng route groups `()` để tổ chức không tạo URL

### 2. Components
- Chia theo chức năng (layout, product, cart, etc.)
- Mỗi component 1 file riêng
- Export default cho main component
- Co-locate sub-components nếu chỉ dùng trong 1 component

### 3. Services
- Tách API calls ra khỏi components
- Mỗi domain 1 service file
- Sử dụng axios interceptors cho auth

### 4. State Management
- Zustand cho global state (auth, cart, UI)
- React Query cho server state (products, orders)
- useState cho local component state

### 5. Types
- Chia theo domain
- Export interfaces/types từ index
- Reuse types giữa frontend và backend nếu có thể

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Headless UI
- **State**: Zustand + React Query
- **Forms**: React Hook Form + Zod
- **HTTP**: Axios
- **Payment**: Stripe Elements
- **Icons**: Heroicons / Lucide React

## Next Steps

1. Tạo các file `.gitkeep` trong các folder trống
2. Setup TypeScript paths trong `tsconfig.json`
3. Tạo barrel exports (`index.ts`) cho components
4. Implement base components trong `components/common`
5. Setup API client và auth interceptors
