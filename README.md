# Grocery Price Comparator

A grocery-price comparison API that finds stores within a given radius and compares the recorded prices for a shopping cart. A React prototype contains login, product and cart screens.

## Features

- Manage stores, products and prices through a NestJS REST API.
- Register, sign in and maintain a personal cart.
- Compare prices for a submitted list of products or the authenticated user's cart. PostgreSQL with PostGIS filters stores by distance, and Redis caches search results.
- Run a Magnit product parser as an on-demand API operation.

## Stack

TypeScript, NestJS, Prisma, PostgreSQL, PostGIS, Redis, React, Vite and Docker Compose.

## Local setup

Use Node.js 24, pnpm and Docker with the Compose plugin. From the repository root, copy .env.example to .env and set POSTGRES_USER and POSTGRES_PASSWORD. Then start PostgreSQL and Redis.

```sh
docker compose up -d db redis
```

Copy backend/.env.example to backend/.env, set a private JWT_SECRET and enter a DATABASE_URL that matches the Compose credentials for grocery_db on port 5432. Keep Redis available on `localhost:6379`. If PostGIS is missing in an existing database, enable it in `grocery_db` with `CREATE EXTENSION IF NOT EXISTS postgis;`.

```sh
cd backend
pnpm install --frozen-lockfile
pnpm exec prisma migrate deploy
pnpm exec prisma generate
pnpm start:dev
```

Open [Swagger UI](http://localhost:3000/docs). Add a store with coordinates, a product and a price before testing `POST /search/cart`. Use a nearby latitude and longitude and include the product ID.

In a separate terminal, start the UI prototype from the repository root.

```sh
cd frontend
pnpm install
pnpm dev
```

Open [Vite](http://localhost:5173). The product and cart screens currently show placeholder content. Use Swagger to exercise the API.
