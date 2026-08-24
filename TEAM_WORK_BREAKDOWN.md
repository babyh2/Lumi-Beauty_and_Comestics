# Phân Chia Công Việc - Team 3 Frontend Developers

## Foundation Prerequisite

Trước khi bắt đầu Phase 1, tất cả developers dùng workspace root đã được setup sẵn:

```bash
npm install
npm run dev:storefront
npm run dev:admin
```

Khi copy code từ project hoàn thiện, mỗi PR chỉ được copy task của phase được giao và dependency trực tiếp của task đó. Không copy hoặc ghi đè `package.json`, `package-lock.json`, `apps/*/next.config.mjs`, Tailwind/PostCSS config, `.env.example`, `middleware.ts`, hay `packages/shared/src/index.ts` nếu chưa có Dev1 review.

---

## Team Structure

- **Dev1** (bạn): Senior Frontend Developer + Lead + Merger
- **Dev2**: Frontend Developer
- **Dev3**: Frontend Developer

## Chiến lược Phân chia

### Nguyên tắc
1. **Parallel Work**: Mỗi dev làm việc trên các module độc lập trong cùng phase
2. **Merge Points**: Dev1 merge sau mỗi phase nhỏ để tránh conflict lớn
3. **Dependencies**: Các phase được sắp xếp sao cho output của dev này là input của dev khác
4. **Code Review**: Dev1 review tất cả PR trước khi merge

### Git Workflow
- **Main branch**: `main` (production-ready)
- **Dev branches**: `dev1/feature-name`, `dev2/feature-name`, `dev3/feature-name`
- **Merge strategy**: PR → Review → Merge to main sau mỗi phase

---

## PHASE 1: Foundation & Setup (Week 1-2) - 80h total

### 🎯 Mục tiêu Phase
Setup project structure, base components, authentication flow

### Dev1 (Lead) - 30h
**Task 1.1: Project Setup & Architecture** (8h)
- [ ] Setup Next.js project với TypeScript, TailwindCSS
- [ ] Configure ESLint, Prettier
- [ ] Setup folder structure theo SYSTEM_DESIGN
- [ ] Configure environment variables (.env.example)
- [ ] Setup path aliases trong tsconfig.json
- [ ] Create base .gitignore
- [ ] Document: CONTRIBUTING.md, README.md

**Task 1.2: Base API Infrastructure** (10h)
- [ ] `src/services/api.ts`: Axios instance với interceptors
- [ ] `src/services/auth.service.ts`: Register, login, logout APIs
- [ ] `src/config/api.config.ts`: API endpoints configuration
- [ ] `src/types/api.ts`: Base API response types
- [ ] Error handling wrapper

**Task 1.3: Auth State Management** (8h)
- [ ] `src/store/authStore.ts`: Zustand auth store
- [ ] `src/contexts/AuthContext.tsx`: Auth context provider
- [ ] `src/hooks/useAuth.ts`: Auth hook
- [ ] `src/middleware/auth.middleware.ts`: Protected route logic
- [ ] JWT token management (refresh, storage)

**Task 1.4: Review & Merge** (4h)
- [ ] Code review Dev2 & Dev3 PRs
- [ ] Resolve merge conflicts
- [ ] Integration testing
- [ ] Update documentation

**Branch**: `dev1/phase1-foundation`
**PR Title**: "Phase 1: Foundation - API, Auth State, Project Setup"

---

### Dev2 - 25h
**Task 1.5: Layout Components** (15h)
- [ ] `src/components/layout/Header.tsx`
  - Logo, search bar, cart button, auth buttons
  - Responsive mobile menu
- [ ] `src/components/layout/Footer.tsx`
  - Links, newsletter signup, social icons
- [ ] `src/components/layout/MainNav.tsx`
  - Categories dropdown, navigation links
- [ ] `src/components/layout/Breadcrumb.tsx`
- [ ] `src/app/layout.tsx`: Root layout integration
- [ ] Sticky header behavior

**Task 1.6: Common UI Components** (10h)
- [ ] `src/components/common/Button.tsx` (variants: primary, secondary, outline)
- [ ] `src/components/common/Input.tsx` (with error state)
- [ ] `src/components/common/Modal.tsx`
- [ ] `src/components/common/Spinner.tsx`
- [ ] `src/components/common/Badge.tsx`
- [ ] `src/components/common/Toast.tsx` (notification system)
- [ ] Tailwind component classes

**Branch**: `dev2/phase1-layout-components`
**PR Title**: "Phase 1: Layout & Common UI Components"

---

### Dev3 - 25h
**Task 1.7: Authentication Pages** (15h)
- [ ] `src/app/auth/login/page.tsx`: Login page
- [ ] `src/app/auth/register/page.tsx`: Register page
- [ ] `src/app/auth/forgot-password/page.tsx`
- [ ] `src/app/auth/verify-email/page.tsx`
- [ ] `src/components/auth/LoginForm.tsx`
- [ ] `src/components/auth/RegisterForm.tsx`
- [ ] `src/components/auth/ForgotPasswordForm.tsx`
- [ ] Form validation with React Hook Form + Zod
- [ ] `src/schemas/auth.schema.ts`

**Task 1.8: Type Definitions** (10h)
- [ ] `src/types/user.ts`: User, Customer types
- [ ] `src/types/product.ts`: Product, ProductColor types
- [ ] `src/types/order.ts`: Order, OrderStatus types
- [ ] `src/types/cart.ts`: Cart, CartItem types
- [ ] `src/types/common.ts`: Pagination, ApiResponse types
- [ ] `src/types/review.ts`: Review types
- [ ] Export barrel files (index.ts)

**Branch**: `dev3/phase1-auth-types`
**PR Title**: "Phase 1: Auth Pages & Type Definitions"

---

### 🔄 Phase 1 Merge Point
**Merge Order**: Dev3 → Dev2 → Dev1
**Integration Test**: Login/Register flow works end-to-end

---

## PHASE 2: Guest Features - Product Browsing (Week 3-4) - 100h total

### 🎯 Mục tiêu Phase
Homepage, product listing, product detail, search, filters

### Dev1 (Lead) - 35h
**Task 2.1: Product Service & State** (12h)
- [ ] `src/services/product.service.ts`: Product APIs
- [ ] `src/hooks/useProducts.ts`: React Query product hooks
- [ ] `src/hooks/useSearch.ts`: Search logic
- [ ] `src/hooks/useFilters.ts`: Filter state management
- [ ] `src/utils/format.ts`: Price, date formatting
- [ ] `src/config/routes.config.ts`: Route constants

**Task 2.2: Product Detail Page** (15h)
- [ ] `src/app/products/[id]/page.tsx`
- [ ] `src/components/product/ProductImageGallery.tsx`
  - Main image + thumbnails
  - Lightbox zoom
  - Image lazy loading
- [ ] `src/components/product/ProductInfo.tsx`
  - Title, brand, price, rating
  - Stock status
- [ ] `src/components/product/ColorSelector.tsx`
- [ ] `src/components/product/QuantitySelector.tsx`
- [ ] `src/components/product/AddToCartButton.tsx`
- [ ] `src/components/product/RelatedProducts.tsx`
- [ ] Product view tracking

**Task 2.3: Review & Merge** (8h)
- [ ] Review all PRs
- [ ] Integration testing
- [ ] Performance optimization (image loading)

**Branch**: `dev1/phase2-product-detail`
**PR Title**: "Phase 2: Product Detail Page & Services"

---

### Dev2 - 35h
**Task 2.4: Homepage** (20h)
- [ ] `src/app/page.tsx`: Homepage
- [ ] Hero carousel component
- [ ] Featured products section
- [ ] `src/components/category/CategoryGrid.tsx`
- [ ] `src/components/category/CategoryCard.tsx`
- [ ] `src/components/brand/BrandCarousel.tsx`
- [ ] `src/components/brand/BrandCard.tsx`
- [ ] Smooth scrolling, animations
- [ ] Mobile responsive

**Task 2.5: Product Card Component** (15h)
- [ ] `src/components/product/ProductCard.tsx`
  - Image, name, brand, price, rating
  - Quick view button
  - Add to cart button
  - Wishlist icon
  - Hover effects
- [ ] `src/components/product/ProductGrid.tsx`
  - Responsive grid (4-2-1 cols)
  - Loading skeleton
- [ ] Image optimization with Next/Image

**Branch**: `dev2/phase2-homepage-product-card`
**PR Title**: "Phase 2: Homepage & Product Card"

---

### Dev3 - 30h
**Task 2.6: Product Listing & Filters** (20h)
- [ ] `src/app/products/page.tsx`: Product listing
- [ ] `src/components/product/FilterSidebar.tsx`
- [ ] `src/components/product/BrandFilter.tsx`
- [ ] `src/components/product/CategoryFilter.tsx`
- [ ] `src/components/product/PriceRangeSlider.tsx`
- [ ] `src/components/product/RatingFilter.tsx`
- [ ] `src/components/product/ColorFilter.tsx`
- [ ] `src/components/product/TagFilter.tsx`
- [ ] `src/components/product/SortDropdown.tsx`
- [ ] `src/components/common/Pagination.tsx`
- [ ] URL query params sync

**Task 2.7: Search Page** (10h)
- [ ] `src/app/search/page.tsx`
- [ ] Search results with highlighting
- [ ] No results state with suggestions
- [ ] Recent searches (localStorage)
- [ ] Debounced search input

**Branch**: `dev3/phase2-listing-search`
**PR Title**: "Phase 2: Product Listing, Filters & Search"

---

### 🔄 Phase 2 Merge Point
**Merge Order**: Dev2 → Dev3 → Dev1
**Integration Test**: Browse products, filter, search works

---

## PHASE 3: User Features - Cart & Checkout (Week 5-6) - 120h total

### 🎯 Mục tiêu Phase
Shopping cart, checkout flow, user dashboard, orders, reviews

### Dev1 (Lead) - 45h
**Task 3.1: Cart State & Service** (12h)
- [ ] `src/store/cartStore.ts`: Zustand cart store
- [ ] `src/services/cart.service.ts`: Cart APIs
- [ ] `src/hooks/useCart.ts`: Cart operations
- [ ] Cart persistence (localStorage + backend sync)
- [ ] Cart item quantity limits

**Task 3.2: Checkout Flow** (20h)
- [ ] `src/app/checkout/shipping/page.tsx`
- [ ] `src/app/checkout/payment/page.tsx`
- [ ] `src/app/checkout/confirmation/page.tsx`
- [ ] `src/components/checkout/ShippingForm.tsx`
- [ ] `src/components/checkout/PaymentForm.tsx` (Stripe integration)
- [ ] `src/components/checkout/OrderSummary.tsx`
- [ ] `src/components/checkout/StepIndicator.tsx`
- [ ] `src/services/order.service.ts`: Order APIs
- [ ] `src/schemas/order.schema.ts`: Order validation
- [ ] Protected route middleware

**Task 3.3: Review & Merge** (13h)
- [ ] Code review
- [ ] Test payment flow (Stripe test mode)
- [ ] Integration testing

**Branch**: `dev1/phase3-cart-checkout`
**PR Title**: "Phase 3: Cart & Checkout Flow"

---

### Dev2 - 40h
**Task 3.4: Cart Page** (15h)
- [ ] `src/app/cart/page.tsx`
- [ ] `src/components/cart/CartItem.tsx`
  - Product image, name, price
  - Quantity selector
  - Remove button
- [ ] `src/components/cart/CartSummary.tsx`
- [ ] `src/components/cart/CartButton.tsx` (header cart icon)
- [ ] `src/components/cart/MiniCart.tsx` (dropdown)
- [ ] Empty cart state
- [ ] Continue shopping button

**Task 3.5: Account Dashboard** (15h)
- [ ] `src/app/account/layout.tsx`: Account layout with sidebar
- [ ] `src/app/account/page.tsx`: Dashboard overview
- [ ] `src/components/account/AccountNav.tsx`
- [ ] `src/components/account/DashboardStats.tsx`
- [ ] Quick stats: orders count, reviews count
- [ ] Recent orders preview

**Task 3.6: Profile Management** (10h)
- [ ] `src/app/account/profile/page.tsx`
- [ ] `src/components/account/ProfileForm.tsx`
  - Avatar upload
  - Name, email, phone, birth date, gender
- [ ] `src/components/account/PasswordForm.tsx`
- [ ] `src/services/user.service.ts`: User profile APIs
- [ ] `src/schemas/user.schema.ts`: Profile validation

**Branch**: `dev2/phase3-cart-account`
**PR Title**: "Phase 3: Cart Page & Account Dashboard"

---

### Dev3 - 35h
**Task 3.7: Order Management** (20h)
- [ ] `src/app/account/orders/page.tsx`: Order history
- [ ] `src/app/account/orders/[id]/page.tsx`: Order detail
- [ ] `src/components/account/OrderCard.tsx`
- [ ] `src/components/account/OrderStatusBadge.tsx`
- [ ] `src/components/account/OrderTimeline.tsx`
- [ ] `src/hooks/useOrders.ts`: Order queries
- [ ] Order filters (All, Pending, Shipped, Delivered)
- [ ] Cancel order functionality
- [ ] Download invoice button

**Task 3.8: Review System** (15h)
- [ ] `src/app/account/reviews/page.tsx`: My reviews
- [ ] `src/components/product/ReviewList.tsx`
- [ ] `src/components/product/ReviewCard.tsx`
- [ ] `src/components/product/ReviewForm.tsx` (modal)
- [ ] `src/services/review.service.ts`: Review APIs
- [ ] `src/hooks/useReviews.ts`: Review operations
- [ ] `src/schemas/review.schema.ts`: Review validation
- [ ] Star rating input component
- [ ] Review edit/delete

**Branch**: `dev3/phase3-orders-reviews`
**PR Title**: "Phase 3: Orders & Reviews"

---

### 🔄 Phase 3 Merge Point
**Merge Order**: Dev3 → Dev2 → Dev1
**Integration Test**: Complete purchase flow end-to-end

---

## PHASE 4: Admin Dashboard (Week 7-8) - 100h total

### 🎯 Mục tiêu Phase
Admin panel for managing products, orders, customers, reviews

### Dev1 (Lead) - 35h
**Task 4.1: Admin Infrastructure** (12h)
- [ ] `src/app/admin/layout.tsx`: Admin layout
- [ ] `src/components/admin/AdminNav.tsx`: Admin sidebar
- [ ] `src/services/admin.service.ts`: Admin APIs
- [ ] Admin route protection (role check)
- [ ] `src/hooks/useAdmin.ts`: Admin operations

**Task 4.2: Order Management** (15h)
- [ ] `src/app/admin/orders/list/page.tsx`
- [ ] `src/app/admin/orders/[id]/page.tsx`
- [ ] `src/components/admin/OrderActions.tsx`
  - Confirm, reject, mark as shipped
- [ ] Order status update with reason
- [ ] Email notifications on status change
- [ ] Order filters and search

**Task 4.3: Review & Merge** (8h)
- [ ] Code review all admin features
- [ ] Admin permission testing
- [ ] Integration testing

**Branch**: `dev1/phase4-admin-orders`
**PR Title**: "Phase 4: Admin Infrastructure & Order Management"

---

### Dev2 - 35h
**Task 4.4: Product Management** (25h)
- [ ] `src/app/admin/products/list/page.tsx`
- [ ] `src/app/admin/products/create/page.tsx`
- [ ] `src/app/admin/products/[id]/edit/page.tsx`
- [ ] `src/components/admin/ProductForm.tsx`
  - Basic info (name, brand, price, type, category)
  - Description editor
  - Image upload (multiple)
  - Color variants
  - Inventory (SKU, stock)
  - Tags
- [ ] `src/components/admin/DataTable.tsx` (reusable)
- [ ] Product search and filters
- [ ] Bulk actions (delete, activate/deactivate)

**Task 4.5: Category Management** (10h)
- [ ] `src/app/admin/categories/page.tsx`
- [ ] Create/edit/delete categories
- [ ] Category tree view
- [ ] Drag-and-drop reordering

**Branch**: `dev2/phase4-admin-products`
**PR Title**: "Phase 4: Admin Product & Category Management"

---

### Dev3 - 30h
**Task 4.6: Dashboard & Statistics** (15h)
- [ ] `src/app/admin/page.tsx`: Admin overview
- [ ] `src/app/admin/statistics/overview/page.tsx`
- [ ] `src/app/admin/statistics/sales/page.tsx`
- [ ] `src/app/admin/statistics/products/page.tsx`
- [ ] `src/components/admin/StatsCard.tsx`
- [ ] `src/components/admin/RevenueChart.tsx` (Chart.js)
- [ ] `src/components/admin/SalesChart.tsx`
- [ ] `src/services/analytics.service.ts`
- [ ] Date range picker
- [ ] Export to CSV

**Task 4.7: Customer & Review Management** (15h)
- [ ] `src/app/admin/customers/list/page.tsx`
- [ ] `src/app/admin/customers/[id]/page.tsx`
- [ ] `src/components/admin/CustomerDetail.tsx`
- [ ] Customer search and filters
- [ ] Activate/deactivate customer
- [ ] `src/app/admin/reviews/page.tsx`
- [ ] `src/components/admin/ReviewModerationCard.tsx`
- [ ] Approve/reject reviews
- [ ] Review filters (pending, approved, rejected)

**Branch**: `dev3/phase4-admin-stats`
**PR Title**: "Phase 4: Admin Dashboard & Customer Management"

---

### 🔄 Phase 4 Merge Point
**Merge Order**: Dev3 → Dev2 → Dev1
**Integration Test**: Complete admin CRUD operations

---

## PHASE 5: Chatbot & Polish (Week 9-10) - 80h total

### 🎯 Mục tiêu Phase
Chatbot widget, UI polish, responsive, performance optimization

### Dev1 (Lead) - 30h
**Task 5.1: Chatbot Integration** (15h)
- [ ] `src/services/chatbot.service.ts`: Chatbot API
- [ ] `src/store/chatStore.ts`: Chat state
- [ ] `src/hooks/useChat.ts`: Chat operations
- [ ] Session management
- [ ] Message history persistence

**Task 5.2: Final Review & Optimization** (15h)
- [ ] Code review all features
- [ ] Performance audit (Lighthouse)
- [ ] Image optimization
- [ ] Code splitting optimization
- [ ] SEO meta tags
- [ ] Accessibility audit (a11y)
- [ ] Browser compatibility testing
- [ ] Documentation update

**Branch**: `dev1/phase5-polish`
**PR Title**: "Phase 5: Final Optimization & Polish"

---

### Dev2 - 25h
**Task 5.3: Chatbot UI** (20h)
- [ ] `src/components/chatbot/ChatbotWidget.tsx`
  - Floating button (bottom right)
  - Expand/collapse animation
- [ ] `src/components/chatbot/ChatWindow.tsx`
  - Message list
  - Scroll to bottom on new message
- [ ] `src/components/chatbot/ChatMessage.tsx`
  - User vs bot message styles
  - Typing indicator
- [ ] `src/components/chatbot/ChatInput.tsx`
  - Text input with send button
  - Quick reply chips
- [ ] `src/components/chatbot/ChatProductCard.tsx`
  - Product preview in chat
  - Add to cart from chat
- [ ] Chat animations and transitions

**Task 5.4: Mobile Responsiveness** (5h)
- [ ] Mobile menu improvements
- [ ] Touch gestures (swipe, pinch zoom)
- [ ] Mobile checkout flow
- [ ] Bottom navigation for mobile

**Branch**: `dev2/phase5-chatbot-ui`
**PR Title**: "Phase 5: Chatbot UI & Mobile Polish"

---

### Dev3 - 25h
**Task 5.5: Additional Features** (15h)
- [ ] `src/app/wishlist/page.tsx`: Wishlist page
- [ ] Wishlist add/remove functionality
- [ ] `src/app/account/suggestions/page.tsx`: Product suggestions
- [ ] `src/components/account/SuggestionForm.tsx`
- [ ] `src/app/admin/suggestions/page.tsx`: Admin suggestion review
- [ ] Category and brand pages
  - `src/app/categories/[slug]/page.tsx`
  - `src/app/brands/[slug]/page.tsx`

**Task 5.6: Error Handling & Loading States** (10h)
- [ ] Error pages (404, 500)
- [ ] Loading skeletons for all pages
- [ ] Toast notification system
- [ ] Form error displays
- [ ] Network error handling
- [ ] Retry logic

**Branch**: `dev3/phase5-features`
**PR Title**: "Phase 5: Wishlist, Suggestions & Error Handling"

---

### 🔄 Phase 5 Merge Point
**Merge Order**: Dev3 → Dev2 → Dev1
**Final Integration Test**: Full application testing

---

## Summary: Hours Breakdown

| Phase | Dev1 (Lead) | Dev2 | Dev3 | Total | Duration |
|-------|-------------|------|------|-------|----------|
| Phase 1: Foundation | 30h | 25h | 25h | 80h | Week 1-2 |
| Phase 2: Guest Features | 35h | 35h | 30h | 100h | Week 3-4 |
| Phase 3: User Features | 45h | 40h | 35h | 120h | Week 5-6 |
| Phase 4: Admin Dashboard | 35h | 35h | 30h | 100h | Week 7-8 |
| Phase 5: Polish & Chatbot | 30h | 25h | 25h | 80h | Week 9-10 |
| **TOTAL** | **175h** | **160h** | **145h** | **480h** | **10 weeks** |

**Dev1 phụ trách thêm**: Code review, merge, integration testing = +40h
**Total project**: ~520h (≈13 weeks với buffer)

---

## Communication & Sync

### Daily Standup (15 phút)
- Mỗi dev báo cáo: Done yesterday, Plan today, Blockers
- Dev1 coordinate dependencies

### Phase Review Meeting (1h)
- Cuối mỗi phase: Demo, retrospective
- Plan next phase tasks

### Tools
- **GitHub Projects**: Task tracking
- **Slack/Discord**: Team communication
- **Figma**: Design reference (nếu có)
- **GitHub PR**: Code review

---

## Dependencies Matrix

| Dev | Phase 1 Depends On | Phase 2 Depends On | Phase 3 Depends On | Phase 4 Depends On |
|-----|-------------------|-------------------|-------------------|-------------------|
| Dev1 | - | Phase 1 complete | Phase 2 complete | Phase 3 complete |
| Dev2 | Dev1 API setup | Phase 1 complete | Phase 2 complete | Phase 3 complete |
| Dev3 | - | Phase 1 complete | Phase 2 complete | Phase 3 complete |

**Critical Path**: Dev1 API setup → All devs can work parallel → Merge → Next phase

---

## Git Branching Strategy

```
main (production)
  │
  ├─ dev1/phase1-foundation
  ├─ dev2/phase1-layout-components
  └─ dev3/phase1-auth-types
      │
      └─ (merge all to main after Phase 1)
          │
          ├─ dev1/phase2-product-detail
          ├─ dev2/phase2-homepage-product-card
          └─ dev3/phase2-listing-search
              │
              └─ (merge all to main after Phase 2)
                  └─ ... (continues)
```

**Merge Flow**:
1. Dev hoàn thành task → Create PR
2. Dev1 review PR
3. Fix issues if any
4. Merge to main
5. All devs pull latest main
6. Continue next tasks

---

## Success Criteria

### Phase 1 ✅
- [ ] Login/Register works
- [ ] Protected routes work
- [ ] Layout renders correctly

### Phase 2 ✅
- [ ] Homepage loads products
- [ ] Product listing with filters works
- [ ] Product detail page displays correctly
- [ ] Search returns results

### Phase 3 ✅
- [ ] Add to cart works
- [ ] Checkout flow completes (test mode)
- [ ] Order history displays
- [ ] Review submission works

### Phase 4 ✅
- [ ] Admin can CRUD products
- [ ] Admin can manage orders
- [ ] Statistics display correctly

### Phase 5 ✅
- [ ] Chatbot responds to queries
- [ ] Mobile responsive
- [ ] Performance: Lighthouse score >90
- [ ] No console errors

---

## Contingency Plan

### If Behind Schedule
1. **Defer features**: Wishlist, suggestions (Phase 5)
2. **Simplify**: Use basic charts instead of complex ones
3. **Prioritize**: Focus on core purchase flow

### If Ahead of Schedule
1. **Add features**: Social login, advanced filters
2. **Polish**: Animations, micro-interactions
3. **Testing**: Write unit tests, E2E tests

---

**Document Created**: 2026-08-17
**Status**: Ready for Implementation
**Next Action**: Create GitHub Project và assign tasks
