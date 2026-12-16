const request = require("supertest");
const app = require("./app");

describe("Health & Core Endpoints", () => {
  test("GET /api/health returns 200 and { status: 'ok' }", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("GET / returns 200 welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  test("GET /unknown-route returns 404", async () => {
    const res = await request(app).get("/unknown-route");
    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ error: "Route not found" });
  });
});
