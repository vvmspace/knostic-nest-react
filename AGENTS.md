# Project: Tiny Inventory Management System (Knostic Home Assignment)

## Goal
Build a full-stack inventory management system tracking Stores and Products with a Many-to-Many relationship. The key focus is on "Production Readiness" (Docker, API semantics, Error handling, Testing) rather than just features.

## Requirements Analysis

### 1. Architecture
- **Monorepo Structure**:
  - `/frontend`: React + Tailwind CSS (Vite).
  - `/backend`: NestJS + TypeScript + PostgreSQL.
  - `/e2e`: End-to-End tests using Puppeteer.
  - `/data`: Database volume (gitignored).
  - `docker-compose.yml`: Orchestration.
  - `package.json`: Root scripts.

### 2. Backend (`backend/`)
- **Stack**: NestJS, TypeScript, PostgreSQL (via TypeORM or Prisma - User mentioned "indices likely checked", TypeORM is standard Nest, but Prisma is also good. NestJS default is often TypeORM. I will use TypeORM as it's very "Nest-native" and allows explicit migration generation as requested `migration:generate`).
- **Data Model**:
  - `Store`: name, etc.
  - `Product`: name, category, price, quantity.
  - `StoreProduct`: Junction table (Many-to-Many). Inventory count might live here if it varies by store, or just simple link. Assignment says "tracks stores and the products they carry". Usually quantity is per store. So M:N with attributes (Inventory).
- **API**:
  - Prefix: `/api/v1`.
  - Swagger/OpenAPI documentation (using decorators).
  - DTOs and Validation (class-validator).
  - Endpoints: CRUD for Stores/Products, filtering, pagination.
  - **Non-trivial operation**: Aggregation (e.g., total inventory value per store).
- **Database**:
  - PostgreSQL.
  - Indices on frequently queried fields (filtering).
  - Migrations: Explicit generation and run steps.
  - Seeding: Script to populate initial data.

### 3. Frontend (`frontend/`)
- **Stack**: React (TypeScript), Tailwind CSS.
- **Design**: "Premium" aesthetic.
  - Light Mode: Alpine White, Light Blue, Dark Blue, Red.
  - Dark Mode: Jet Black Metallic, smooth gradients.
- **Features**:
  - List View (Stores/Products) with filtering and pagination.
  - Detail/Edit View.
  - Error/Loading states.

### 4. E2E (`e2e/`)
- **Stack**: Puppeteer.
- **Scope**: "Source of truth" for checking if the app works. Wraps around the frontend.

### 5. Infrastructure
- Docker Compose:
  - `db`: Postgres.
  - `backend`: NestJS app.
  - `frontend`: Served (likely via Nginx or just a dev server for the assignment, but "production ready" implies a build. However, for "home assignment" dev mode is often accepted if "run with single command". I'll aim for a production-ish build or a robust dev setup).
  - `proxy`: To route `/api` to backend and rest to frontend (or use Vite proxy in dev/Nginx in prod). User asked to "proxy folder /api".

## Plan of Action
1.  **Setup Directory & Git**: structure, `.gitignore`.
2.  **Initialize Backend**: NestJS setup, install dependencies (pg, typeorm, swagger, class-validator).
3.  **Initialize Frontend**: Vite setup, install tailwind.
4.  **Initialize E2E**: Jest + Puppeteer setup.
5.  **Docker Setup**: `docker-compose.yml` and `Dockerfile`s.
6.  **Backend Implementation**:
    - Config (Env vars).
    - DB connection.
    - Entities (Store, Product).
    - API Resources.
    - Seeding.
    - Swagger.
7.  **Frontend Implementation**:
    - Theme setup (Colors).
    - API Client.
    - Components (Layout, list, form).
    - Integration.
8.  **E2E Implementation**:
    - Basic sanity tests.
    - Critical flow tests.
9.  **Refinement**: README, verification.
