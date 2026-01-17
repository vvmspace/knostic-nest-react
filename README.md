# Tiny Inventory

> A production-ready inventory management system built with NestJS, React, and Typescript.

## Quick Start

1.  **Run with Docker**:
    ```bash
    docker compose up --build
    ```
    The application will be available at: [http://localhost](http://localhost)

2.  **API Documentation**:
    Swagger UI is available at: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
    (Note: Port 3000 is exposed for direct access if needed, but the main app proxies requests).

## Features

-   **Stores Management**: Create and view stores.
-   **Products Management**: Full CRUD, with filtering (Category, Store, Price) and pagination.
-   **Inventory Value**: Real-time aggregation of total inventory value per store.
-   **UI**: Dark mode and Light mode.

## Tech Stack

-   **Backend**: NestJS, TypeORM, PostgreSQL.
-   **Frontend**: React, Vite, Tailwind CSS.
-   **Infrastructure**: Docker Compose, Nginx (Frontend serving + Proxy).
-   **Testing**: Puppeteer (E2E), Jest.

## API Sketch

-   `GET /stores`: List all stores.
-   `GET /stores/:id`: Detail view.
-   `GET /stores/:id/inventory-value`: Returns `{ storeId, totalInventoryValue }`.
-   `POST /products`: Create product.
-   `GET /products`: List products (query params: `page`, `limit`, `category`, `storeId`, `minPrice`, `maxPrice`).

## Decisions & Trade-offs

-   **Monorepo Structure**: Kept frontend and backend separate but in one repo for simplicity.
-   **Database**: PostgreSQL chosen for reliability and TypeORM support.
-   **Validation**: Used `class-validator` in NestJS for robust DTO validation.
-   **Frontend State**: Local state (useState/useEffect) used instead of Redux/Zustand as the app scope is small, reducing boilerplate.
-   **Docker**: Multi-stage builds used for Frontend to keep image size small (Nginx alpine).
-   **Migrations**: Explicit migration generation workflow chosen over `synchronize: true` for production safety.

## Testing Approach

-   **E2E Testing**: `puppeteer` scripts located in `e2e/`. They simulate real user flows (Creating a store, Adding a product) to ensure critical paths work.
-   **Unit Testing**: NestJS defaults (Jest) available but focus was on E2E for this assignment.

## Future Improvements

-   Add Authentication (JWT).
-   Implement specific "Inventory" entity to allow reusable "Catalog Product" M:N linking correctly (currently 1:N Store->Product logic for simplicity).
-   Add CI/CD pipeline (GitHub Actions).
