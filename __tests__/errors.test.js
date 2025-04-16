import request from "supertest";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import app from "#app";
import db from "#db/client";

beforeAll(async () => {
  await db.connect();
});
afterAll(async () => {
  await db.end();
});
beforeEach(async () => {
  await db.query("BEGIN");
});
afterEach(async () => {
  await db.query("ROLLBACK");
});

describe("POST /appointments", () => {
  it("sends 400 if patient does not exist", async () => {
    const response = await request(app).post("/appointments").send({
      patientId: 9999,
      doctorId: 1,
      date: "2222-02-22",
      reason: "sick",
    });
    expect(response.status).toBe(400);
  });

  it("sends 400 if doctor does not exist", async () => {
    const response = await request(app).post("/appointments").send({
      patientId: 1,
      doctorId: 9999,
      date: "2222-02-22",
      reason: "sick",
    });
    expect(response.status).toBe(400);
  });

  it("sends 400 if either id is not a number", async () => {
    const response = await request(app).post("/appointments").send({
      patientId: "a",
      doctorId: "b",
      date: "2222-02-22",
      reason: "sick",
    });
    expect(response.status).toBe(400);
  });

  it("sends 400 if the date format is not valid", async () => {
    const response = await request(app).post("/appointments").send({
      patientId: 1,
      doctorId: 1,
      date: "zzzz",
      reason: "sick",
    });
    expect(response.status).toBe(400);
  });

  it("sends 400 if the date is not in range", async () => {
    const response = await request(app).post("/appointments").send({
      patientId: 1,
      doctorId: 1,
      date: "9999-99-99",
      reason: "sick",
    });
    expect(response.status).toBe(400);
  });
});
