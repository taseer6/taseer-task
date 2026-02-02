# Contact List E2E & API Test Automation Framework

## Overview


### What This Framework Provides

- **Unified testing** - Single framework (Playwright) for both UI and API tests
- **Isolated test data** - Each test creates and cleans up its own data
- **Parallel execution** - 4-shard CI pipeline for faster execution

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Install Playwright browsers
pnpm exec playwright install --with-deps

# Run all tests
pnpm run tests:e2e

# Run with UI mode (recommended for development)
pnpm exec playwright test --ui
```

---

## Architecture Overview

```
src/
├── support/
│   ├── api/                    # API layer (Service Object Pattern)
│   │   ├── config.ts           # Centralized configuration
│   │   ├── schemas/            # Zod validation schemas
│   │   └── services/           # Domain-specific service classes
│   │
│   ├── pages/                  # Page Object Model
│   │   ├── base.page.ts        # Abstract base page
│   │   └── [feature].page.ts   # Feature-specific pages
│   │
│   ├── fixtures/               # Playwright test fixtures
│   │   ├── auth.fixture.ts     # UI authentication
│   │   └── api.fixture.ts      # API client setup
│   │
│   ├── factories/              # Test data factories
│   │   ├── userFactory.ts
│   │   └── contactFactory.ts
│   │
│   └── utils/                  # Constants and helpers
│
└── tests/
    ├── api/                    # API integration tests
    └── ui/                     # E2E UI tests
```

**Layer Responsibilities:**

| Layer | Purpose |
|-------|---------|
| **Services** | Wrap HTTP calls in domain operations with typed responses |
| **Pages** | Encapsulate UI selectors and interactions |
| **Fixtures** | Provide reusable test setup with automatic cleanup |
| **Factories** | Generate unique, realistic test data |

---

## Design Decisions

### 1. Service Object Pattern for API Layer

**Context:** Tests needed to make API calls for setup, assertions, and direct API testing.

| Approach | Pros | Cons |
|----------|------|------|
| Raw Playwright API calls | Simple, no abstraction | Duplicated HTTP logic, no type safety, tests coupled to endpoints |
| Service Object wrapper | Typed responses, centralized auth, readable tests | Additional abstraction layer |

**Choice:** Service Objects. The overhead of maintaining service classes is offset by tests reading as domain operations (`contactsApi.create(`) rather than HTTP details.

**Trade-off:** More boilerplate upfront. For a very small test suite this might be over-engineering, but it pays off as tests grow.

### 2. Page Object Model with Abstract Base

**Context:** UI tests needed consistent patterns for interacting with pages.

| Approach | Pros | Cons |
|----------|------|------|
| Inline selectors in tests | Quick to write | Duplicated selectors, hard to update |
| Page Objects | Centralized selectors, reusable actions | More files, indirection |
| Component-based | Maximum reuse | Over-engineered for simple app |

**Choice:** Page Objects with a shared base class. Common elements (submit buttons, navigation) live in the base; pages extend with specific selectors.

**Trade-off:** Some duplication across pages that could be extracted to components. Accepted for simplicity given the application's size.

### 3. Fixture-Based Test Setup

**Context:** Tests needed authenticated users without repeating login flows.

| Approach | Pros | Cons |
|----------|------|------|
| `beforeEach` hooks | Familiar pattern | Manual cleanup, shared state risks |
| Playwright fixtures | Automatic cleanup, dependency injection | Learning curve |
| Global setup | Fastest execution | Shared state between tests |

**Choice:** Playwright fixtures with per-test scope. Each test gets isolated data with guaranteed cleanup.

**Trade-off:** Slower than worker-scoped fixtures (more API calls), but simpler debugging and complete isolation. See Trade-offs section.

### 4. Factory Pattern for Test Data

**Context:** Tests needed unique, realistic data to avoid collisions in parallel runs.

| Approach | Pros | Cons |
|----------|------|------|
| Hardcoded values | Simple | Collisions, unrealistic |
| Random generators | Unique | Inconsistent, hard to debug |
| Factories with Faker | Unique, realistic, overridable | Additional dependency |

**Choice:** Domain-focused factories using Faker.js with timestamp-based uniqueness for emails.

**Trade-off:** Adds a dependency (Faker) but significantly improves test reliability and readability.

---

## Key Trade-offs

### Per-Test Fixtures vs Worker-Scoped Setup

**Chose:** Per-test fixtures with individual setup/teardown

**Sacrificed:** Execution speed (more API calls per run)

**Gained:**
- Complete test isolation—failures never leak state
- Simpler debugging—each test is self-contained
- No shared state bugs when tests run in different orders

**Impact:** Slower than worker-scoped approach. Acceptable for current suite size. Would revisit if suite grows significantly or execution time becomes problematic.

### Playwright Auto-Waiting vs Custom Retry Logic

**Chose:** Rely on Playwright's auto-waiting with CI-level retries (`retries: 2`)

**Sacrificed:** Deterministic single-run results

**Gained:**
- Simpler test code (no manual wait logic)
- Tests fail fast locally rather than hiding timing issues
- CI retries catch genuine transient failures

**Impact:** Occasional CI runs require a retry. Monitored but not yet problematic.

### HTML Reports vs Allure/Custom Dashboards

**Chose:** Basic HTML reporting with blob merging

**Sacrificed:** Historical trends, flakiness detection, rich visualizations


## Limitations

 
### Technical Constraints

- **No database access** - Cannot seed data directly; all setup goes through API calls
- **Single-tenant test data** - Tests assume a shared environment
- **No API schema access** - Tests assume a shared environment
- 

### Known Gaps

- **No test categorization** - All tests run together; no smoke/regression/full suite tagging
- **Limited error screenshots** - Available via trace but not embedded in reports by default
- **No flakiness tracking** - Would require Allure or custom reporting integration
- **No test data setup** - test heavily relies on runtime-generated data via UI (no pre-seeded data).
- **docker image** - no published docker image for easy reuse.(could split local and ci dockerfiles)
- **Monolith structure** -  all ui and api tests are in the same repo. Could use monorepo/turborepo for larger scale/multiple project.
- **Abstraction** -  Abstraction layers (service objects, page objects) add complexity that may be overkill for very small test suites.
- **API setup** -  API tools could be changed to allign with developer preferences (e.g., Axios, Supertest, jest).

---

## Challenges & Solutions

### Test Data Collisions in Parallel Execution

**Problem:** Tests passed locally but failed randomly in CI due to duplicate email conflicts when parallel tests created identical data.

**Solution:** Combined timestamp + random suffix for all generated identifiers:
```typescript
email: `test_${Date.now()}_${faker.string.alphanumeric(5)}@test.com`
```

**Choices:** Design test data generation assuming parallel execution from the start.

### Authentication State Across Tests

**Choices:** Each test needed an authenticated user, but repeating login flows was slow and brittle.

**Solution:** Fixtures that register a user via API, provide the token, and delete the user on cleanup:
```typescript
registeredUserWithToken: async ({ authApi, testUser }, use) => {
    const { data } = await authApi.register(testUser);
    await use({ user: testUser, token: data.token });
    await authApi.deleteUser(data.token);
};
```

**Lesson:** API-based auth setup is faster and more reliable than UI login flows for test scaffolding.



### CI Execution Speed

**Problem:** Sequential test execution made CI feedback loops too slow.

**Solution:** 4-shard parallel execution with blob report merging. Each shard runs independently; reports combine after all shards complete.


---

## CI/CD Pipeline

The GitHub Actions workflow implements:

- **Triggers:** Push and Pull Request (excludes markdown/docs changes)
- **Concurrency:** Cancels in-progress runs on new pushes
- **Test Sharding:** 4 parallel shards
- **Caching:** Playwright browsers cached by lockfile hash
- **Artifacts:** Test results (7-day retention), HTML report (14-day retention)

```
┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐
│ Shard 1 │  │ Shard 2 │  │ Shard 3 │  │ Shard 4 │
└────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘
     └────────────┴─────┬─────┴────────────┘
                        ▼
               ┌────────────────┐
               │  Merge Reports │
               └────────────────┘
```

### Docker Support

```bash
docker-compose up --build
```

Optimizations: layer caching for dependencies, official Playwright base image with pre-built browsers, 2GB shared memory for parallel browser stability.

---

## Future Improvements

- **Allure reporting** - Historical trends, flakiness detection, richer visualizations
- **Test tagging** - Smoke vs regression vs full suite categorization


---

## Tools & Technologies

| Tool | Purpose |
|------|---------|
| **Playwright** | E2E and API testing framework |
| **TypeScript** | Type safety |
| **Faker.js** | Test data generation |
| **ESLint + Prettier** | Code quality |
| **Husky** | Pre-commit hooks |

### Why Playwright?

Single tool for both UI and API testing, with built-in auto-waiting, parallel execution, trace viewer for debugging, and excellent TypeScript support.

---

## Usage Reference

### Running Tests

```bash
# All tests
pnpm run tests:e2e

# API tests only
pnpm exec playwright test src/tests/api/

# UI tests only
pnpm exec playwright test src/tests/ui/

# Specific file
pnpm exec playwright test src/tests/api/contacts.spec.ts

# Debug mode
pnpm exec playwright test --debug

# View report
pnpm exec playwright show-report src/reports
```

### Code Quality

```bash
pnpm run lint        # Check issues
pnpm run lint:fix    # Auto-fix
pnpm run format      # Format files
```

### Environment Variables (Optional)

| Variable | Default | Description |
|----------|---------|-------------|
| `API_BASE_URL` | `https://thinking-tester-contact-list.herokuapp.com` | API endpoint |
| `UI_BASE_URL` | `https://thinking-tester-contact-list.herokuapp.com` | UI application URL |

---

 
---

