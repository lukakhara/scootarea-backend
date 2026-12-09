# ScootArea API

REST API for  https://scoot-area-next-js.vercel.app/en, an electric scooter sales platform. Built with Node.js, Express, TypeScript, PostgreSQL and Prisma.

**Frontend repo:**  https://github.com/lukakhara/scoot_area_nextJs

## Features

- RESTful API for scooters, categories and orders
- PostgreSQL database managed with Prisma ORM
- Layered architecture: routes, controllers, services
- Request validation and centralized error handling
- Environment-based configuration

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- npm

### Installation

```bash
git clone https://github.com/your-username/scootarea-api.git
cd scootarea-api
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/scootarea"
CORS_ORIGIN=http://localhost:3000
```

### Database Setup

```bash
npx prisma migrate dev
npx prisma db seed
```

### Run Locally

```bash
npm run dev
```

API runs at [http://localhost:4000](http://localhost:4000).

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── routes/         # Route definitions
├── controllers/    # Request/response handling
├── services/       # Business logic and Prisma queries
├── middlewares/    # Validation, error handling
├── lib/            # Prisma client, helpers
└── server.ts       # App entry point
prisma/
├── schema.prisma
└── seed.ts
```

## API Endpoints

| Method | Endpoint            | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/scooters`     | List all scooters    |
| GET    | `/api/scooters/:id` | Get scooter by ID    |
| POST   | `/api/scooters`     | Create a scooter     |
| PATCH  | `/api/scooters/:id` | Update a scooter     |
| DELETE | `/api/scooters/:id` | Delete a scooter     |

### Example Request

```bash
curl http://localhost:4000/api/scooters
```

```json
[
  {
    "id": 1,
    "name": "Model X",
    "price": 899,
    "range": 45
  }
]
```

## Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start dev server with reload |
| `npm run build`        | Compile TypeScript           |
| `npm start`            | Run compiled build           |
| `npx prisma studio`    | Open Prisma database GUI     |

## Roadmap

- [ ] Authentication and admin roles
- [ ] Orders and checkout endpoints
- [ ] Pagination, search and filtering
- [ ] Automated API tests

## Author

**Luka Kharaishvili** — Frontend developer, Tbilisi, Georgia
GitHub https://github.com/lukakhara
LinkedIn [(https://linkedin.com/in/your-profile)](https://www.linkedin.com/in/luka-kharaishvili-222066289/)

## License

MIT
