# Lab 9 — Course Management API (Udemy-Style)

Backend REST API for managing courses built with **Express.js**, **Mongoose (MongoDB)**, and **Express Router**.

## Project Structure

```
course-api/
├── server.js
├── routes/
│   └── courseRouter.js
├── models/
│   └── Course.js
├── test-api.js
├── .env.example
└── package.json
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `MONGO_URI` to your local MongoDB or MongoDB Atlas connection string.
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints

| Method   | Endpoint       | Description                                                    |
| -------- | -------------- | -------------------------------------------------------------- |
| `POST`   | `/courses`     | Create a new course                                            |
| `GET`    | `/courses`     | Get all courses (supports `?category=` and `?instructorName=`) |
| `GET`    | `/courses/:id` | Get a specific course by ID                                    |
| `PUT`    | `/courses/:id` | Update a course by ID                                          |
| `DELETE` | `/courses/:id` | Delete a course by ID                                          |

## Testing

With the server running (`npm start`), run the sample CRUD test suite in another terminal:

```bash
npm test
```
