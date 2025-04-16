import express from "express";
const app = express();
export default app;

import morgan from "morgan";

import appointmentsRouter from "#api/appointments";
import doctorsRouter from "#api/doctors";
import patientsRouter from "#api/patients";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Morgan is logging middleware!
app.use(morgan("dev"));

app.use("/appointments", appointmentsRouter);
app.use("/patients", patientsRouter);
app.use("/doctors", doctorsRouter);

// Handles PostgreSQL errors
app.use((err, req, res, next) => {
  // Foreign key violation
  if (err.code === "23503") {
    return res.status(400).send(err.detail);
  }

  // TODO

  next(err);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});
