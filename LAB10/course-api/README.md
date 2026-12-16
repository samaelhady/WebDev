# Labs 9 & 10 — Course Management API (Express, MongoDB, Docker, Railway & GitHub Actions)

Backend REST API for managing courses built with **Express.js**, **Mongoose (MongoDB)**, **Express Router**, **Docker / Docker Compose**, **Jest + Supertest**, and **GitHub Actions CI**.

## Project Structure

```
LAB10/course-api/
├── app.js               # Express app (exported for Jest/Supertest)
├── server.js            # Connects to MongoDB & listens on 0.0.0.0:PORT
├── app.test.js          # Jest + Supertest health & core tests
├── routes/
│   └── courseRouter.js  # CRUD routes for /courses
├── models/
│   └── Course.js        # Mongoose schema & model ("Courses")
├── Dockerfile           # Container image definition (node:22-alpine)
├── .dockerignore
├── compose.yaml         # Backend + MongoDB multi-container setup
├── test-api.js          # Sample CRUD test script against a live server
├── .env.example
└── package.json
```

CI workflow at repo root: `.github/workflows/ci.yml`

## Endpoints

| Method   | Endpoint         | Description                                                    |
| -------- | ---------------- | -------------------------------------------------------------- |
| `GET`    | `/api/health`    | Health check (`{ "status": "ok" }`)                            |
| `POST`   | `/courses`       | Create a new course                                            |
| `GET`    | `/courses`       | Get all courses (supports `?category=` and `?instructorName=`) |
| `GET`    | `/courses/:id`   | Get a specific course by ID                                    |
| `PUT`    | `/courses/:id`   | Update a course by ID                                          |
| `DELETE` | `/courses/:id`   | Delete a course by ID                                          |

## Local Development & Tests

```bash
cd LAB10/course-api
npm install
npm test        # Runs Jest + Supertest (app.test.js)
npm start       # Starts the Express server
```

## Docker (Lab 10 — Tasks 1–3)

### Run backend container standalone
```bash
cd LAB10/course-api
docker build -t course-api .
docker run --env-file .env -p 5000:5000 course-api
```

### Run backend + MongoDB with Docker Compose
```bash
cd LAB10/course-api
docker compose up --build
```
Then verify: `http://localhost:5000/api/health`

## Deploy on Railway + Wait for CI (Lab 10 — Tasks 4–6)

1. Push your repo to GitHub (`main` branch).
2. On [railway.com](https://railway.com), create **New Project → Deploy from GitHub repo** and select this repository.
3. In the backend service **Settings → Root Directory**, set `/LAB10/course-api`.
4. On the project canvas, click **+ New → Database → MongoDB**.
5. In the backend service **Variables**, add:
   - `MONGO_URI=${{MongoDB.MONGO_URL}}`
6. In the backend service **Settings → Networking**, click **Generate Domain** and test `https://<your-domain>.up.railway.app/api/health`.
7. In the backend service **Settings**, turn on **Wait for CI**.
8. To verify CI gating (Task 6): change `expect(res.statusCode).toBe(200)` to `500` in `app.test.js`, commit and push (confirm red ✗ in GitHub Actions and Railway skips deploy), then revert back to `200` and push (confirm green ✓ and Railway deploys).
