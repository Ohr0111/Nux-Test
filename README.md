# Nuxt Dev Test

## Setup

### 1. Environment variables
Create a `.env` file from `.env.example`

### 2. Start PostgreSQL with Docker
docker compose up -d

### 3. Install dependencies
npm install

### 4. Setup Prisma
npx prisma generate
npx prisma db push
npx prisma db seed

### 5. Start server
npm run dev

## Routes
http://localhost:3000/

http://localhost:3000/admin/products