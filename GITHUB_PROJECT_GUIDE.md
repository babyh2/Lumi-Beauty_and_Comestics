# Hướng dẫn Quản lý Task trên GitHub Project

## Tổng quan

Tài liệu này hướng dẫn cách setup và sử dụng GitHub Projects để quản lý công việc cho team 3 frontend developers làm việc trên dự án Lumi Beauty & Cosmetics.

---

## 1. Setup GitHub Project

### Bước 1: Tạo GitHub Project

1. Đi tới repository: `https://github.com/your-username/Lumi-Beauty_and_Comestics`
2. Click tab **"Projects"** → Click **"New project"**
3. Chọn template: **"Team backlog"** (hoặc "Board" nếu đơn giản hơn)
4. Đặt tên: **"Lumi Frontend Development"**
5. Description: "Frontend development tracking for 3-dev team"
6. Visibility: **Private** (hoặc Public nếu open-source)
7. Click **"Create project"**

### Bước 2: Configure Project Views

GitHub Projects hỗ trợ nhiều views. Tạo các views sau:

#### View 1: Board (Default)
- Layout: **Board**
- Group by: **Status**
- Columns:
  - 📋 **Backlog** (chưa bắt đầu)
  - 🚀 **Ready** (sẵn sàng làm)
  - 🔨 **In Progress** (đang làm)
  - 👀 **In Review** (đang review PR)
  - ✅ **Done** (hoàn thành)

#### View 2: By Developer
- Layout: **Board**
- Group by: **Assignee**
- Filter: `status:In Progress OR status:Ready`
- Mục đích: Xem mỗi dev đang làm gì

#### View 3: By Phase
- Layout: **Table**
- Group by: **Phase** (custom field)
- Sort by: **Priority**
- Mục đích: Xem tổng quan từng phase

#### View 4: Timeline (Gantt Chart)
- Layout: **Roadmap**
- Group by: **Phase**
- Mục đích: Xem timeline dự án

### Bước 3: Thêm Custom Fields

Settings → Fields → Add field:

1. **Phase** (Single select)
   - Options:
     - Phase 1: Foundation
     - Phase 2: Guest Features
     - Phase 3: User Features
     - Phase 4: Admin Dashboard
     - Phase 5: Polish & Chatbot

2. **Priority** (Single select)
   - Options:
     - 🔥 Critical
     - ⚡ High
     - 🟡 Medium
     - 🔵 Low

3. **Estimate** (Number)
   - Unit: Hours
   - Purpose: Effort estimation

4. **Dev** (Single select)
   - Options:
     - Dev1 (Lead)
     - Dev2
     - Dev3

5. **Component** (Multi select)
   - Options:
     - Layout
     - Auth
     - Product
     - Cart
     - Checkout
     - Account
     - Admin
     - API
     - Common

---

## 2. Tạo Issues cho Tất cả Tasks

Dựa trên file `TEAM_WORK_BREAKDOWN.md`, tạo issues cho tất cả tasks.

### Template Issue

**Title Format**: `[Phase X] [Dev Y] Task Name`

**Example**: `[Phase 1] [Dev1] Project Setup & Architecture`

**Issue Body Template**:
```markdown
## Description
[Mô tả task]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Technical Details
- Files to create: `src/services/api.ts`, `src/config/api.config.ts`
- Dependencies: None (hoặc list dependencies)

## Estimated Hours
8h

## Phase
Phase 1: Foundation

## Related Issues
- Depends on: #issue_number (nếu có)
- Blocks: #issue_number (nếu có)

## Branch Name
`dev1/phase1-foundation`

## PR Checklist
- [ ] Code follows style guide
- [ ] Tests added (if applicable)
- [ ] Documentation updated
- [ ] No console errors
- [ ] Reviewed by Dev1
```

### Nhanh: Script Tạo Issues Hàng loạt

Sử dụng GitHub CLI (`gh`):

**Cài đặt GitHub CLI**:
```bash
# Windows (with winget)
winget install --id GitHub.cli

# Mac
brew install gh

# Login
gh auth login
```

**Script tạo issues** (`create-issues.sh`):
```bash
#!/bin/bash

# PHASE 1 - Dev1
gh issue create \
  --title "[Phase 1] [Dev1] Project Setup & Architecture" \
  --body "Setup Next.js project, configure ESLint, folder structure\n\nEstimate: 8h" \
  --label "Phase 1,Dev1,setup" \
  --assignee "your-username"

gh issue create \
  --title "[Phase 1] [Dev1] Base API Infrastructure" \
  --body "Create Axios instance, auth service, API config\n\nEstimate: 10h" \
  --label "Phase 1,Dev1,api" \
  --assignee "your-username"

# ... (tiếp tục cho tất cả tasks)
```

Hoặc tạo bằng tay qua UI (recommended cho lần đầu để hiểu workflow).

---

## 3. Workflow - Quy trình Làm việc

### 3.1. Daily Workflow cho Developers

#### Bước 1: Chọn Task
1. Vào **Project Board** → View **"Board"**
2. Lọc tasks: **Assignee = Me** AND **Status = Ready**
3. Chọn task có **Priority** cao nhất
4. Move task từ **"Ready"** sang **"In Progress"**

#### Bước 2: Làm việc trên Task
1. Tạo branch từ `main`:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b dev1/phase1-foundation
   ```

2. Code implementation
3. Commit thường xuyên với message rõ ràng:
   ```bash
   git commit -m "feat: setup axios instance with interceptors"
   git commit -m "feat: add auth service with login/register"
   ```

4. Push code:
   ```bash
   git push origin dev1/phase1-foundation
   ```

#### Bước 3: Tạo Pull Request
1. Trên GitHub, create Pull Request:
   - Title: Same as issue title
   - Description: 
     ```markdown
     Closes #issue_number
     
     ## Changes
     - Added axios instance
     - Implemented auth service
     - Added error handling
     
     ## Screenshots
     (if applicable)
     
     ## Testing
     - [ ] Tested login flow
     - [ ] Tested error handling
     ```

2. Link PR với issue:
   - Trong PR description: `Closes #123`
   - Hoặc dùng sidebar: "Development" → Link issue

3. Request review từ **Dev1**

4. Move issue từ **"In Progress"** sang **"In Review"**

#### Bước 4: Code Review
**Reviewer (Dev1)**:
1. Check PR trên GitHub
2. Review code:
   - Code quality
   - Follows conventions
   - No security issues
   - Performance considerations
3. Leave comments nếu cần sửa
4. Approve hoặc Request changes

**Developer**:
1. Nếu có changes requested:
   - Fix issues
   - Commit & push
   - Re-request review
2. Nếu approved:
   - Chờ Dev1 merge

#### Bước 5: Merge & Close
**Dev1 (Lead)**:
1. Merge PR vào `main`
2. Delete branch (nếu không cần)
3. Issue tự động close (nếu dùng `Closes #123`)
4. Move card sang **"Done"**

**All devs**:
1. Pull latest `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Tiếp tục task tiếp theo

---

### 3.2. Dev1 (Lead) Workflow - Merge Manager

#### Daily Tasks
1. **Morning**: Check all open PRs
2. Review PRs theo thứ tự priority
3. Merge PRs sau khi approve
4. Resolve conflicts nếu có
5. Notify team về breaking changes
6. Update project board

#### Weekly Tasks
1. **Monday**: Plan tasks cho tuần
2. **Friday**: Phase review meeting
3. Update progress report
4. Adjust priorities nếu cần

#### End of Phase
1. **Integration testing**: Test tất cả features của phase
2. **Bug fixing**: Fix issues phát hiện
3. **Documentation**: Update README, CHANGELOG
4. **Demo**: Present to stakeholders (nếu có)
5. **Retrospective**: Discuss what went well, what to improve

---

## 4. Labels - Sử dụng Labels

Tạo labels để phân loại issues:

### By Phase
- `phase-1` 🟦 - Foundation
- `phase-2` 🟩 - Guest Features
- `phase-3` 🟨 - User Features
- `phase-4` 🟧 - Admin Dashboard
- `phase-5` 🟪 - Polish & Chatbot

### By Developer
- `dev1` 👤 - Dev1 (Lead)
- `dev2` 👤 - Dev2
- `dev3` 👤 - Dev3

### By Type
- `feature` ✨ - New feature
- `bug` 🐛 - Bug fix
- `refactor` 🔨 - Code refactoring
- `docs` 📝 - Documentation
- `test` 🧪 - Testing

### By Priority
- `critical` 🔥 - Must do now
- `high` ⚡ - Important
- `medium` 🟡 - Normal
- `low` 🔵 - Nice to have

### By Component
- `layout` 🎨 - Layout components
- `auth` 🔐 - Authentication
- `product` 🛍️ - Product features
- `cart` 🛒 - Shopping cart
- `admin` 👨‍💼 - Admin panel
- `api` 🔌 - API integration

### Special Labels
- `blocked` 🚫 - Blocked by another task
- `needs-review` 👀 - Needs code review
- `breaking-change` ⚠️ - Breaking changes

---

## 5. Milestones - Theo dõi Phase

Tạo milestones cho mỗi phase:

### Milestone 1: Foundation
- **Title**: Phase 1: Foundation & Setup
- **Due date**: 2 weeks from start
- **Description**: Project setup, auth, base components
- **Link issues**: All Phase 1 issues

### Milestone 2: Guest Features
- **Title**: Phase 2: Guest Features
- **Due date**: Week 3-4
- **Description**: Homepage, product listing, search

### Milestone 3: User Features
- **Title**: Phase 3: User Features
- **Due date**: Week 5-6
- **Description**: Cart, checkout, orders, reviews

### Milestone 4: Admin Dashboard
- **Title**: Phase 4: Admin Dashboard
- **Due date**: Week 7-8
- **Description**: Admin CRUD, statistics

### Milestone 5: Polish & Chatbot
- **Title**: Phase 5: Polish & Chatbot
- **Due date**: Week 9-10
- **Description**: Chatbot, optimization, testing

**Track progress**: Milestones page hiển thị % complete.

---

## 6. Automation - GitHub Actions Workflows

### Auto-assign Labels
`.github/workflows/auto-label.yml`:
```yaml
name: Auto Label PRs

on:
  pull_request:
    types: [opened]

jobs:
  label:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/labeler@v4
        with:
          repo-token: "${{ secrets.GITHUB_TOKEN }}"
```

`.github/labeler.yml`:
```yaml
'phase-1':
  - 'src/services/**'
  - 'src/config/**'

'phase-2':
  - 'src/components/product/**'
  - 'src/app/products/**'

'auth':
  - 'src/app/auth/**'
  - 'src/components/auth/**'

'api':
  - 'src/services/**'
```

### Auto-close Stale Issues
```yaml
name: Close Stale Issues

on:
  schedule:
    - cron: '0 0 * * *'

jobs:
  stale:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/stale@v8
        with:
          stale-issue-message: 'This issue is stale. Closing in 7 days.'
          days-before-stale: 30
          days-before-close: 7
```

### Auto-notify on PR
Slack/Discord notification khi có PR mới.

---

## 7. Communication Best Practices

### Issue Comments
- **Ask questions**: Tag người liên quan `@username`
- **Update progress**: Comment "50% done" khi đang làm
- **Blockers**: Comment "Blocked by #123" nếu bị block

### PR Comments
- **Be specific**: "Line 45: Consider using useMemo here"
- **Be kind**: "Nice work! Just a small suggestion..."
- **Use suggestions**: GitHub cho phép suggest code changes trực tiếp

### Commit Messages
Follow Conventional Commits:
```
feat: add login form component
fix: resolve cart total calculation bug
refactor: extract API client to separate file
docs: update README with setup instructions
test: add unit tests for auth service
style: format code with prettier
chore: update dependencies
```

### PR Title Format
```
[Phase X] Feature name - Brief description
```
Examples:
- `[Phase 1] Auth - Add login and register forms`
- `[Phase 2] Products - Implement product listing with filters`
- `[Phase 3] Cart - Add shopping cart functionality`

---

## 8. Tracking Progress - Báo cáo Tiến độ

### Daily Standup (In-person hoặc GitHub Discussions)

Template:
```markdown
## Daily Standup - [Date]

### Dev1
- ✅ Yesterday: Completed API setup
- 🚀 Today: Working on checkout flow
- 🚫 Blockers: None

### Dev2  
- ✅ Yesterday: Finished homepage layout
- 🚀 Today: Building product card component
- 🚫 Blockers: Waiting for product API (#45)

### Dev3
- ✅ Yesterday: Auth pages done
- 🚀 Today: Adding form validation
- 🚫 Blockers: None
```

### Weekly Summary (GitHub Discussion)

Template:
```markdown
## Week [X] Summary

### Completed
- [x] #12 - Project setup
- [x] #15 - Auth forms
- [x] #18 - Layout components

### In Progress
- [ ] #23 - Homepage (80% done)
- [ ] #27 - Product detail (50% done)

### Blocked
- [ ] #34 - Cart (waiting for API)

### Next Week Plan
- Dev1: Complete checkout flow
- Dev2: Product listing page
- Dev3: Order management

### Metrics
- PRs merged: 8
- Issues closed: 12
- Burndown: On track 📈
```

### Phase Report

At end of each phase, create report:
```markdown
## Phase 1 Completion Report

### Stats
- Duration: 2 weeks (as planned)
- Issues completed: 15/15 ✅
- PRs merged: 18
- Lines of code: ~5,000

### Achievements
- ✅ Project structure established
- ✅ Auth system working
- ✅ Base components ready

### Challenges
- TypeScript configuration took longer than expected
- API integration delays (resolved)

### Learnings
- Better to setup ESLint early
- Need more detailed task breakdown

### Next Phase Preview
Starting Phase 2: Guest Features
Expected completion: Week 4
```

---

## 9. Tools & Integrations

### Recommended Tools

1. **GitHub CLI** (`gh`)
   - Fast issue/PR creation from terminal
   ```bash
   gh issue create --title "Bug: login fails"
   gh pr create --fill
   gh pr list
   gh pr view 123
   ```

2. **GitHub Desktop** (for Git GUI)
   - Visual branch management
   - Easy conflict resolution

3. **VS Code Extensions**
   - GitHub Pull Requests
   - GitLens
   - GitHub Issues

4. **Browser Extensions**
   - Refined GitHub
   - Octotree (file tree sidebar)

### Integrations

1. **Slack/Discord**
   - Install GitHub app
   - Subscribe to repo notifications:
     ```
     /github subscribe owner/repo issues pulls commits
     ```

2. **Linear** (Alternative to GitHub Projects)
   - More powerful project management
   - Bi-directional sync with GitHub

3. **Jira** (If required by company)
   - Jira-GitHub integration
   - Link commits/PRs to Jira tickets

---

## 10. Example: Phase 1 Complete Flow

### Week 1 - Start Phase 1

**Monday Morning**:
```bash
# Dev1 creates all Phase 1 issues
gh issue create --title "[Phase 1] [Dev1] Project Setup" ...
gh issue create --title "[Phase 1] [Dev2] Layout Components" ...
gh issue create --title "[Phase 1] [Dev3] Auth Pages" ...

# Assign to developers
gh issue edit 12 --add-assignee dev1-username
gh issue edit 13 --add-assignee dev2-username
gh issue edit 14 --add-assignee dev3-username

# Move to "Ready" column in project
```

**Dev1 starts work**:
```bash
git checkout -b dev1/phase1-foundation
# ... code ...
git commit -m "feat: setup next.js project with typescript"
git commit -m "feat: configure eslint and prettier"
git push origin dev1/phase1-foundation

# Create PR
gh pr create --fill
```

**Dev1 (as reviewer) reviews Dev2's PR**:
```bash
gh pr view 15
gh pr review 15 --comment --body "Looks good, just one suggestion"
gh pr review 15 --approve
gh pr merge 15
```

**Friday - Phase 1 Review**:
- All issues closed ✅
- All PRs merged ✅
- Integration test passed ✅
- Ready for Phase 2

---

## 11. Troubleshooting

### Issue: PR conflicts
**Solution**:
```bash
git checkout main
git pull origin main
git checkout your-branch
git merge main
# Resolve conflicts
git commit
git push
```

### Issue: Issue not auto-closing
**Solution**: 
- Check PR description has `Closes #123` or `Fixes #123`
- Must merge to default branch (main)

### Issue: Can't see project board
**Solution**: 
- Check repository access
- Check project visibility settings

### Issue: Tasks không sync giữa Issues và Projects
**Solution**:
- Manually add issues to project
- Or use automation: Settings → Workflows → Auto-add issues

---

## 12. Quick Reference - Cheat Sheet

### Git Commands
```bash
# Start new task
git checkout main && git pull
git checkout -b dev1/feature-name

# Daily work
git add .
git commit -m "feat: description"
git push origin branch-name

# Update from main
git pull origin main

# Finish task
git push origin branch-name
# Create PR on GitHub
```

### GitHub CLI
```bash
# Issues
gh issue list
gh issue create
gh issue view 123
gh issue close 123

# PRs
gh pr list
gh pr create --fill
gh pr view 123
gh pr checkout 123
gh pr merge 123
gh pr review 123 --approve
```

### Markdown Shortcuts in Issues/PRs
```markdown
# Link to issue
#123

# Link to PR
#456

# Mention user
@username

# Task list
- [ ] Todo
- [x] Done

# Code block
```javascript
const x = 1;
```

# Quote
> This is a quote

# Image
![alt text](url)
```

---

## 13. Appendix: Full Example Issues

### Example Issue 1

**Title**: `[Phase 1] [Dev1] Base API Infrastructure`

**Description**:
```markdown
## 📝 Description
Setup base API infrastructure using Axios with interceptors for authentication and error handling.

## ✅ Acceptance Criteria
- [ ] Axios instance created with base URL configuration
- [ ] Request interceptor adds JWT token to headers
- [ ] Response interceptor handles 401/403 errors
- [ ] Error handling wrapper for all API calls
- [ ] Auth service with register/login/logout methods
- [ ] TypeScript types for API responses

## 🔧 Technical Details

### Files to Create
- `src/services/api.ts` - Axios instance
- `src/services/auth.service.ts` - Auth API methods
- `src/config/api.config.ts` - API endpoints
- `src/types/api.ts` - Response types

### Dependencies
- Depends on: #12 (Project Setup) ✋
- Blocks: #15 (Auth State Management) 🚧

## ⏱️ Estimate
10 hours

## 🏷️ Metadata
- **Phase**: Phase 1: Foundation
- **Priority**: Critical 🔥
- **Component**: API
- **Dev**: Dev1

## 🌿 Branch
`dev1/phase1-api-infrastructure`

## 📋 PR Checklist
- [ ] Code follows style guide
- [ ] Error handling tested
- [ ] Token refresh logic works
- [ ] No hardcoded values
- [ ] Documentation added to README

## 📚 References
- [Axios Interceptors](https://axios-http.com/docs/interceptors)
- JWT token storage: httpOnly cookies vs localStorage
```

### Example Issue 2

**Title**: `[Phase 2] [Dev2] Product Card Component`

**Description**:
```markdown
## 📝 Description
Create reusable product card component for displaying products in grid/list view.

## ✅ Acceptance Criteria
- [ ] Card shows product image, name, brand, price, rating
- [ ] Hover effect with shadow/scale animation
- [ ] Quick view button on hover
- [ ] Add to cart button
- [ ] Wishlist heart icon (toggle state)
- [ ] Responsive: stacks on mobile
- [ ] Image lazy loading with Next/Image
- [ ] "Out of stock" badge when stock = 0

## 🎨 Design
- Follow design in Figma: [link]
- Use TailwindCSS classes
- Match existing brand colors

## 🔧 Technical Details

### Files
- `src/components/product/ProductCard.tsx`
- `src/components/product/ProductGrid.tsx`

### Props Interface
```typescript
interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
  onQuickView?: (id: string) => void;
  onAddToCart?: (id: string) => void;
}
```

## ⏱️ Estimate
15 hours

## 🏷️ Metadata
- **Phase**: Phase 2
- **Priority**: High ⚡
- **Component**: Product
- **Dev**: Dev2

## 🌿 Branch
`dev2/phase2-product-card`
```

---

## 🎯 Summary

Với workflow trên, team 3 devs có thể:
- ✅ Track công việc rõ ràng trên GitHub Projects
- ✅ Parallel work không conflict
- ✅ Code review có hệ thống
- ✅ Merge code an toàn sau mỗi phase
- ✅ Báo cáo tiến độ tự động
- ✅ Communication tập trung trên GitHub

**Next Steps**:
1. ✅ Đọc tài liệu này
2. 🔨 Setup GitHub Project theo hướng dẫn Section 1
3. 📝 Tạo issues cho Phase 1 (Section 2)
4. 🚀 Bắt đầu development theo workflow (Section 3)

**Questions?** Create a GitHub Discussion hoặc ask trong team chat.

---

**Document Version**: 1.0  
**Last Updated**: 2026-08-17  
**Author**: Dev1 (Lead)  
**Status**: Ready to Use 🚀
