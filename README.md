# Lumi Beauty & Cosmetics - E-commerce Website

> Hệ thống thương mại điện tử chuyên bán mỹ phẩm trang điểm với 931 sản phẩm từ 57 thương hiệu

## 📚 Tài liệu Dự án

Dự án có 4 tài liệu chính để hướng dẫn development:

### 1. [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md) - Thiết kế Hệ thống
- Kiến trúc tổng thể (Frontend + Backend + Database)
- Tech stack chi tiết
- Database schema với 931 sản phẩm
- API endpoints (Store API, Admin API, Chatbot API)
- Security, Performance, Testing strategy
- 7 Implementation phases

### 2. [FRONTEND_STRUCTURE.md](./FRONTEND_STRUCTURE.md) - Cấu trúc Frontend
- Cây thư mục đầy đủ theo Next.js 14 App Router
- Component organization
- Services layer, State management
- TypeScript types structure
- Nguyên tắc tổ chức code

### 3. [TEAM_WORK_BREAKDOWN.md](./TEAM_WORK_BREAKDOWN.md) - Phân chia Công việc
- Phân chia tasks chi tiết cho 3 frontend developers
- 5 phases với timeline 10 weeks
- Dev1 (Lead + Merge), Dev2, Dev3
- Hours breakdown: 480h development + 40h review
- Git branching strategy & merge points

### 4. [GITHUB_PROJECT_GUIDE.md](./GITHUB_PROJECT_GUIDE.md) - Quản lý Task
- Setup GitHub Projects (Board, Views, Custom Fields)
- Workflow: Daily dev workflow, PR process
- Labels, Milestones, Automation
- Communication best practices
- Example issues với templates

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm
- Git
- GitHub account với access to repo

### Setup Development Environment

```bash
# 1. Clone repository
git clone https://github.com/your-username/Lumi-Beauty_and_Comestics.git
cd Lumi-Beauty_and_Comestics

# 2. Install all workspace dependencies
npm install

# 3. Setup local environment files
cp apps/storefront/.env.example apps/storefront/.env.local
cp apps/admin/.env.example apps/admin/.env.local

# 4. Start the storefront
npm run dev:storefront
# http://localhost:3000

# 5. Start the admin app in a separate terminal
npm run dev:admin
# http://localhost:3010
```

### Project Structure

```
Lumi-Beauty_and_Comestics/
├── apps/
│   ├── storefront/            # Customer-facing Next.js 14 application
│   │   ├── src/
│   │   │   ├── app/           # App Router pages
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── lib/           # API client and utilities
│   │   │   ├── store/         # Zustand stores
│   │   │   └── types/         # TypeScript types
│   │   └── public/            # Static assets
│   └── admin/                 # Admin Next.js 14 application (Phase 4 shell)
├── packages/
│   └── shared/                # Cross-app code with explicit shared ownership
├── SYSTEM_DESIGN.md           # System architecture
├── FRONTEND_STRUCTURE.md      # Frontend structure
├── TEAM_WORK_BREAKDOWN.md     # Task breakdown
├── GITHUB_PROJECT_GUIDE.md    # GitHub workflow
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Headless UI
- **State Management**: Zustand + React Query
- **Forms**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Payment**: Stripe Elements

### Backend (Planned)
- **E-commerce Engine**: Medusa 2.0 (Node.js)
- **Database**: PostgreSQL 15+
- **Cache**: Redis
- **Search**: Meilisearch
- **File Storage**: S3-compatible

### DevOps
- **Hosting**: Vercel (Frontend) + Railway (Backend)
- **CI/CD**: GitHub Actions
- **Monitoring**: Sentry + Vercel Analytics

---

## 👥 Team

### Dev1 (Lead) - Merge Manager
**Responsibilities**: API infrastructure, Auth, Cart/Checkout, Code review, Merge
**Hours**: 175h development + 40h review/merge

### Dev2
**Responsibilities**: Layout, Homepage, Product Card, Admin Products, Chatbot UI
**Hours**: 160h development

### Dev3
**Responsibilities**: Auth pages, Types, Product Listing, Orders, Admin Dashboard
**Hours**: 145h development

---

## 📅 Timeline

| Phase | Focus | Duration | Target |
|-------|-------|----------|--------|
| Phase 1 | Foundation & Setup | 2 weeks | Week 2 |
| Phase 2 | Guest Features (Browse) | 2 weeks | Week 4 |
| Phase 3 | User Features (Cart/Order) | 2 weeks | Week 6 |
| Phase 4 | Admin Dashboard | 2 weeks | Week 8 |
| Phase 5 | Chatbot & Polish | 2 weeks | Week 10 |
| **Total** | **MVP Complete** | **10 weeks** | **Week 10** |

**Buffer**: +3 weeks for testing, bug fixes, deployment

---

## 🎯 Features

### Guest Users (Public)
- ✅ Browse 931 products từ 57 brands
- ✅ Search & filter (brand, category, price, rating, color)
- ✅ Product detail với image gallery, colors, reviews
- ✅ Category & brand pages

### Registered Users
- ✅ User authentication (register, login, email verification)
- ✅ Shopping cart & checkout với Stripe
- ✅ Order history & tracking
- ✅ Product reviews
- ✅ Profile management
- ✅ Product suggestions

### Admin Dashboard
- ✅ Product management (CRUD)
- ✅ Order management (confirm, reject, ship)
- ✅ Customer management
- ✅ Review moderation
- ✅ Statistics & reports
- ✅ Product suggestion review

### AI Chatbot
- ✅ Natural language product search (Vietnamese)
- ✅ Smart recommendations
- ✅ Query parsing with spaCy NLP

---

## 🔧 Development Workflow

### 1. Check GitHub Project
- Tìm task được assign với status **"Ready"**
- Move task sang **"In Progress"**

### 2. Create Feature Branch
```bash
git checkout main
git pull origin main
git checkout -b dev1/phase1-feature-name
```

### 3. Development
```bash
# Code implementation
git add .
git commit -m "feat: add feature description"
git push origin dev1/phase1-feature-name
```

### 4. Create Pull Request
- Title: `[Phase X] Feature name - Description`
- Link issue: `Closes #123`
- Request review from Dev1
- Move task sang **"In Review"**

### 5. Code Review & Merge
- Dev1 reviews PR
- Fix issues nếu có
- Dev1 merges to `main`
- Task auto-closes

### 6. Update Local
```bash
git checkout main
git pull origin main
```

Chi tiết workflow: Xem [GITHUB_PROJECT_GUIDE.md](./GITHUB_PROJECT_GUIDE.md)

---

## 📖 Documentation

### For Developers
1. **Start here**: [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md) - Hiểu tổng quan hệ thống
2. **Code structure**: [FRONTEND_STRUCTURE.md](./FRONTEND_STRUCTURE.md) - Biết code ở đâu
3. **Your tasks**: [TEAM_WORK_BREAKDOWN.md](./TEAM_WORK_BREAKDOWN.md) - Biết làm gì
4. **Workflow**: [GITHUB_PROJECT_GUIDE.md](./GITHUB_PROJECT_GUIDE.md) - Biết làm thế nào

### API Documentation
- **Backend API**: TBD (when backend ready)
- **Stripe API**: [Stripe Docs](https://stripe.com/docs/api)

### Design
- **Figma**: TBD (if available)
- **Style Guide**: Follow TailwindCSS conventions

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run linter
npm run lint

# Type check
npm run type-check

# Build for production
npm run build
```

---

## 📦 Deployment

### Staging
- **Platform**: Vercel Preview Deployments
- **URL**: Auto-generated per PR
- **Trigger**: On every push to PR

### Production
- **Platform**: Vercel Production
- **URL**: TBD
- **Trigger**: On merge to `main` branch

---

## 🤝 Contributing

### For Team Members
1. Read all documentation first
2. Follow workflow in [GITHUB_PROJECT_GUIDE.md](./GITHUB_PROJECT_GUIDE.md)
3. Always create PR for review (no direct push to `main`)
4. Write meaningful commit messages (Conventional Commits)
5. Add tests for new features

### Commit Message Format
```
feat: add shopping cart functionality
fix: resolve checkout payment bug
refactor: extract API client to service
docs: update README with setup instructions
test: add unit tests for cart store
style: format code with prettier
chore: update dependencies
```

---

## 📝 Environment Variables

Create `.env.local` in `lumi-frontend/`:

```bash
# API
NEXT_PUBLIC_API_URL=http://localhost:9000
NEXT_PUBLIC_CHATBOT_URL=http://localhost:8001

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- -p 3001
```

### Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
# Clean Next.js cache
rm -rf .next
npm run build
```

---

## 📞 Support

### Questions
- **Technical**: Create GitHub Discussion với tag `question`
- **Bugs**: Create GitHub Issue với label `bug`
- **Documentation**: Create GitHub Issue với label `docs`

### Team Communication
- **Daily Standup**: GitHub Discussions (or sync meeting)
- **Code Review**: GitHub Pull Requests
- **Urgent**: Slack/Discord channel

---

## 📊 Project Status

### Current Phase
**Phase 0**: Documentation Complete ✅

### Progress
- [x] System design document
- [x] Frontend structure planning
- [x] Team work breakdown
- [x] GitHub workflow guide
- [ ] GitHub Project setup
- [ ] Phase 1: Foundation (Next)

### Next Steps
1. Dev1 setup GitHub Project
2. Create issues for Phase 1
3. Begin development

---

## 📄 License

TBD - Add license information

---

## 🎉 Acknowledgments

- **Design inspiration**: Sephora, Ulta Beauty
- **Product data**: 931 products from various makeup brands
- **Tech stack**: Next.js, Medusa, Meilisearch communities

---

## 📚 Additional Resources

### Learning
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Query Docs](https://tanstack.com/query/latest)

### E-commerce Best Practices
- [Baymard Institute](https://baymard.com/)
- [Web.dev Performance](https://web.dev/performance/)
- [A11y Project](https://www.a11yproject.com/)

---

**Last Updated**: 2026-08-17  
**Project Start**: 2026-08-17  
**Status**: Ready for Development 🚀

---

Made with ❤️ by Frontend Team
