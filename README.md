# Pixisphere - Backend (Assignment)

This repository contains a starter Node.js/Express backend used for the Pixisphere assignment. It implements:
- JWT authentication with roles: `client`, `partner`, `admin`.
- Partner onboarding and verification workflow.
- Inquiry creation, matching and lead assignment for partners.
- Simple portfolio management for partners (mocked image URLs).
- Admin endpoints and a small PostgreSQL-backed `admin_stats` table initialized at startup.

**Built with:** Node.js + Express + MongoDB (Mongoose) + PostgreSQL (pg) for admin stats.

**Repository layout (important files):**
- `app.js`: Server bootstrap, MongoDB connection and Postgres init.
- `routes/`: Express routes (`/api/auth`, `/api/partner`, `/api/inquiry`, `/api/admin`).
- `controllers/`, `services/`, `models/`: MVC-style structure for handlers and business logic.
- `utils/pg.js`: Postgres initialization used to create `admin_stats` table.
- `utils/jwt.js`: JWT sign/verify helper.
- `Dockerfile`, `docker-compose.yml`: Containers for app + mongo + postgres.

**Quick Start — Local**

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root and set the following variables (examples):

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/pixisphere
PG_CONNECTION=postgresql://postgres:password@localhost:5432/pixisphere_admin
JWT_SECRET=supersecret
```

3. Ensure MongoDB and PostgreSQL are running locally.

4. Start the app in development mode:

```bash
npm run dev
```

The server listens on the `PORT` (default `4000`). APIs are available under `http://localhost:4000/api/...`.

**Run with Docker (recommended for demo)**

Docker Compose will start MongoDB, PostgreSQL and the app (see `docker-compose.yml`):

```bash
docker-compose up --build
```

The compose file already sets these environment variables for the `app` service:

- `MONGO_URI=mongodb://mongo:27017/pixisphere`
- `PG_CONNECTION=postgresql://postgres:password@postgres:5432/pixisphere_admin`
- `JWT_SECRET=supersecret`

Postgres initialization: on app startup `utils/pg.js` connects (if `PG_CONNECTION` is set) and creates a simple `admin_stats` table and a few starter keys.

Important notes
- OTP is mocked (requestOtp returns OTP `123456`) — useful for demo, replace with SMS provider in production.
- Portfolio image handling is mocked (random placeholder image URLs) — replace with file storage / CDN when needed.

API Summary
- `POST /api/auth/signup` — Register a new user. Body: `{ name, email, password, role }` (role optional).
- `POST /api/auth/login` — Login with `{ email, password }`. Returns JWT token.
- `POST /api/auth/request-otp` — Mock: request OTP for email.
- `POST /api/auth/verify-otp` — Mock: verify OTP and return token.

- Partner routes (require `Authorization: Bearer <token>` and `role: partner`):
   - `POST /api/partner/onboard` — Submit onboarding details `{ services, aadhar, portfolio }`.
   - `GET /api/partner/leads` — Get leads assigned to partner.
   - `POST /api/partner/portfolio` — Add portfolio item `{ url, description }`.
   - `PUT /api/partner/portfolio/:idx/reorder` — Reorder portfolio (body `{ newIndex }`).

- Inquiry routes (client/partner):
   - `POST /api/inquiry` — Create inquiry (client only). Body: `{ category, date, budget, city, referenceImageUrl, tags }`.
   - `GET /api/inquiry/my` — Client's inquiries.
   - `GET /api/inquiry/matched` — Partner's matched inquiries.

- Admin routes (require `role: admin`):
   - `GET /api/admin/verifications` — Pending partner verifications.
   - `PUT /api/admin/verify/:id` — Verify a partner profile.
   - `GET /api/admin/stats` — Returns admin stats (backed by Postgres table initialized at startup).

Example: signup -> login -> create inquiry (curl)

```bash
# signup
curl -X POST http://localhost:4000/api/auth/signup \
   -H "Content-Type: application/json" \
   -d '{"name":"Alice","email":"alice@example.com","password":"pass123"}'

# login
curl -X POST http://localhost:4000/api/auth/login \
   -H "Content-Type: application/json" \
   -d '{"email":"alice@example.com","password":"pass123"}'

# use token from login response to create inquiry (replace <TOKEN>)
curl -X POST http://localhost:4000/api/inquiry \
   -H "Content-Type: application/json" \
   -H "Authorization: Bearer <TOKEN>" \
   -d '{"category":"photography","date":"2025-12-01","budget":5000,"city":"Mumbai"}'
```

Postman
- A collection is included as `postman_collection.json` to explore the endpoints.

Next steps / ideas
- Replace mocked OTP with an SMS/email provider integration.
- Add proper file upload and CDN support for portfolio images.
- Add automated tests and request validation (Joi / express-validator).
- Add role seeding and admin management scripts.

If you want, I can:
- add an `.env.example` file with the variables shown above,
- add a short CONTRIBUTING or DEVELOPMENT section,
- or generate OpenAPI (Swagger) docs for these routes.

---
Updated README generated to reflect current code and usage.
