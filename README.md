# Tiny Inventory

## Run Instructions
Run the entire application (Backend + Database + Frontend) with a single command:
```bash
docker compose up --build
```
Access the application at [http://localhost](http://localhost).
To run tests: `cd e2e && npm install && npm test`.

## API Sketch
- `GET /api/v1/stores` - List all stores.
- `GET /api/v1/stores/:id` - Get store details (includes inventory value).
- `POST /api/v1/stores` - Create a new store.
- `GET /api/v1/products` - List products (supports filtering by `storeId`, `category`, `price`).
- `POST /api/v1/products` - Create product (assign to multiple stores via `storeIds`).
- `PATCH /api/v1/products/:id` - Update product details.

## Decisions & Trade-offs
- **Synchronize: True**: Enabled TypeORM synchronization for a seamless "fresh start" experience without manual migrations, prioritizing ease of review over production safety.
- **Many-to-Many**: Implemented a proper M:N relationship to allow products to be sold in multiple stores, managed via a junction table.
- **Tailwind CSS**: Used for rapid, maintainable styling to achieve a premium aesthetic without writing custom CSS files.
- **Inventory Calculation**: Calculated on-demand when fetching a store. Trade-off: Simpler data model vs potential performance cost at scale.

## Testing Approach
- **E2E Testing (Puppeteer)**: Focused on End-to-End testing to verify the critical user journeys (Creating a Store -> Creating a Product -> Verifying UI). This ensures the integrated system works as expected rather than just isolated components.

## If I had more time
- Add **Unit Tests** for backend services to cover edge cases.
- Implement **Authentication & Authorization** (Login/Protected Routes).
- Set up **CI/CD pipeline** and production-grade migration workflow.
