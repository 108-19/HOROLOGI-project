const request = require("supertest");
const express = require("express");
const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("Auth API Tests", () => {
  test("Register should fail when fields are missing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ email: "test@test.com" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Please fill all fields");
  });

  test("Login should fail when email or password is missing", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@test.com" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Please enter email and password");
  });

  test("Reset password should fail if password is short", async () => {
    const res = await request(app)
      .post("/api/auth/reset-password")
      .send({
        email: "test@test.com",
        newPassword: "123"
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Password must be at least 6 characters");
  });
});