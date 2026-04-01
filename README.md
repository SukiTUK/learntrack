# LearnTrack Backend

REST API for LearnTrack — an AI-powered study companion for managing study plans, notes, and learning sessions.

## Tech Stack

- **Runtime:** Node.js + TypeScript
- **Framework:** Express
- **Database:** MySQL 8.0
- **Auth:** JWT (jsonwebtoken + bcryptjs)
- **Security:** Helmet, CORS, rate limiting

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+

### Setup

```bash
# Install dependencies
npm install

# Copy environment config
cp .env.example .env
# Edit .env with your database credentials and JWT secret

# Run database migration
mysql -u root -p < src/config/migration.sql

# Start development server
npm run dev
```

The API runs on `http://localhost:3001` by default.

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Get JWT token |

### Study Plans (requires auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/study-plans` | List all plans |
| GET | `/api/study-plans/:id` | Get single plan |
| POST | `/api/study-plans` | Create plan |
| PATCH | `/api/study-plans/:id` | Update plan |
| DELETE | `/api/study-plans/:id` | Delete plan |

### Notes (requires auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | List all notes |
| GET | `/api/notes?study_plan_id=X` | Filter by plan |
| GET | `/api/notes/:id` | Get single note |
| POST | `/api/notes` | Create note |
| PATCH | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Service health check |

## Project Structure

```
src/
├── config/
│   ├── database.ts        # MySQL connection pool
│   └── migration.sql      # Database schema
├── middleware/
│   └── auth.ts            # JWT authentication
├── models/
│   ├── user.ts            # User queries + password hashing
│   ├── studyPlan.ts       # Study plan CRUD
│   └── note.ts            # Note CRUD
├── routes/
│   ├── auth.ts            # Register / login
│   ├── studyPlans.ts      # Study plan endpoints
│   └── notes.ts           # Note endpoints
└── server.ts              # Express app entry point
```

## Roadmap

- [ ] Study session tracking endpoints
- [ ] AI-powered note search (Azure OpenAI embeddings + Azure AI Search)
- [ ] Stripe integration for premium features
- [ ] Firebase/GA4 event tracking
- [ ] Docker Compose for local development

## License

MIT
