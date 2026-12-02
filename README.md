# 🎉 EventHive – Event & Ticket Booking Platform

A modular backend API for managing community events, seat-based ticket bookings, and role-based event organization.

- **Live API:** https://eventhive-weld.vercel.app/
- **Interview Video:** https://drive.google.com/file/d/1vx1WVQekY4fSMXZuUvA50YVKWBSoRtjQ/view?usp=sharing

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| Node.js (LTS) | Runtime |
| TypeScript | Strict mode enabled (`strict: true`) |
| Express.js 5.x | Web framework |
| PostgreSQL | Database, native `pg` (Pool) driver, no ORM |
| bcrypt | Password hashing (10 salt rounds) |
| jsonwebtoken | JWT generation and verification |
| Zod | Request body validation via custom validation middleware |
| Vercel | Deployment |

---

## 🏗️ Architecture

Feature-based (modular) and layered architecture:

```
route → controller → service → repository
```

- **Route:** path definition, middleware chaining (auth, validation)
- **Controller:** handles `req`/`res`, calls the service
- **Service:** business logic and business-rule errors (`AppError`)
- **Repository:** the only layer that runs SQL (parameterized queries only)

Errors are handled by a centralized error middleware with a custom `AppError` class. Stack traces and raw SQL errors are never exposed to the client.

### Folder Structure

```
├── README.md
├── package.json
├── tsconfig.json
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    ├── middleware/
    │   ├── auth.middleware.ts
    │   ├── error.middleware.ts
    │   └── validate.middleware.ts
    ├── types/
    ├── utils/
    │   ├── AppError.ts
    │   ├── sendResponse.ts
    │   └── passwordHandler.ts
    └── modules/
        ├── auth/
        ├── event/
        └── booking/
```

---

## 👥 User Roles

| Role | Permissions |
|---|---|
| `attendee` | Register/login, browse and search events, book tickets, view own bookings, cancel own bookings |
| `organizer` | All attendee permissions (except booking their own events, which returns `403`), plus create, update, and delete their own events |

---

## 🗄️ Database Schema

Tables are created automatically on server start (`CREATE TABLE IF NOT EXISTS`), with `CHECK`, `UNIQUE`, `NOT NULL`, and foreign key constraints.

### `users`
| Field | Rules |
|---|---|
| id | Primary key |
| name | Required |
| email | Unique, required |
| password | Required (hashed, never returned) |
| role | Default `attendee`, must be `attendee` or `organizer` |
| created_at / updated_at | Auto timestamps |

### `events`
| Field | Rules |
|---|---|
| id | Primary key |
| title, description, category, location | Required |
| date | Required |
| total_seats | Required, greater than 0 |
| available_seats | Never below 0, never above `total_seats` |
| price | `NUMERIC(10,2)`, 0 or greater |
| organizer_id | FK → `users.id` |
| created_at / updated_at | Auto timestamps |

### `bookings`
| Field | Rules |
|---|---|
| id | Primary key |
| event_id | FK → `events.id` (`ON DELETE CASCADE`) |
| attendee_id | FK → `users.id` |
| tickets_booked | Greater than 0 |
| total_price | `NUMERIC(10,2)`, calculated as `tickets_booked * event.price` |
| status | Default `confirmed`, must be `confirmed` or `cancelled` |
| created_at / updated_at | Auto timestamps |

---

## 🔐 Authentication

- JWT payload: `{ "id": <user id>, "role": "<role>" }`
- Token is accepted in either format:
  - `Authorization: Bearer <JWT_TOKEN>`
  - `Authorization: <JWT_TOKEN>`
- Missing, malformed, expired, or invalid token → `401`
- Valid token but wrong role → `403`
- For `:id` routes: resource existence is checked first (`404`), then ownership/permission (`403`)

---

## 🌐 API Endpoints

Base URL: `/api/v1`

### Auth
| # | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | `/auth/signup` | Public |
| 2 | POST | `/auth/login` | Public |

### Events
| # | Method | Endpoint | Access |
|---|---|---|---|
| 3 | POST | `/events` | Organizer |
| 4 | GET | `/events` (optional `?search=`) | Public |
| 5 | GET | `/events/:id` | Public |
| 6 | PATCH | `/events/:id` | Organizer (owner only) |
| 7 | DELETE | `/events/:id` | Organizer (owner only) |

### Bookings
| # | Method | Endpoint | Access |
|---|---|---|---|
| 8 | POST | `/bookings` | Attendee / Organizer |
| 9 | GET | `/bookings` | Any authenticated user |
| 10 | PATCH | `/bookings/:id/cancel` | Booking owner |

### Key Business Rules

- **Search:** case-insensitive partial match (`ILIKE`) on title or description. Results are ordered by `created_at` descending.
- **Update Event:** only the provided fields change. If `total_seats` is updated, `available_seats = new_total_seats - confirmed tickets sold`. If the result is negative → `400`. Empty body → `400`.
- **Delete Event:** blocked with `400` if the event has any `confirmed` bookings. Cancelled bookings are removed by cascade.
- **Book Tickets:** `404` event not found → `403` organizer booking own event → `400` event already passed → `400` insufficient seats. Then seats are decremented and the booking is created.
- **Cancel Booking:** `404` not found → `403` not the owner → `409` already cancelled → `400` event already passed. Then the status becomes `cancelled` and the seats are restored.

### Response Format

**Success**
```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

**Error**
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [{ "field": "tickets_booked", "message": "Must be at least 1" }]
}
```

### Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful GET, PATCH, DELETE |
| 201 | Resource created |
| 400 | Validation failure, insufficient seats, event already passed, deletion blocked, etc. |
| 401 | Missing, expired, or invalid token |
| 403 | Insufficient role or resource owned by another user |
| 404 | Resource not found |
| 409 | Duplicate email, or booking already cancelled |
| 500 | Unexpected server error |

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 22.x or 24.x (LTS)
- PostgreSQL database

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd eventhive
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/eventhive
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |

### 4. Run the server (development)
```bash
npm run dev
```

The server starts on `http://localhost:5000`. Database tables are created automatically on startup.

> If you use a production build, run the `build` and `start` scripts defined in `package.json`.

---

## 🚀 Deployment

Deployed on Vercel: https://eventhive-weld.vercel.app/

Set `DATABASE_URL`, `JWT_SECRET`, and `JWT_EXPIRES_IN` in the Vercel project's Environment Variables.

---

## 🔒 Security Notes

- All SQL uses parameterized queries (`$1, $2, ...`), so user input is never concatenated into SQL.
- Passwords are hashed with bcrypt and never returned in responses.
- `organizer_id` and `attendee_id` always come from the verified JWT (`req.user`), never from the request body.
- Login returns the same message for a wrong email and a wrong password.
- Raw database errors and stack traces are never exposed to the client.

---

## 📹 Interview Video

Walkthrough covering JWT authentication flow and role-based authorization:
https://drive.google.com/file/d/1vx1WVQekY4fSMXZuUvA50YVKWBSoRtjQ/view?usp=sharing