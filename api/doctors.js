import express from "express";
const router = express.Router();
export default router;

import { getAppointmentsByDoctorId } from "#db/queries/appointments";
import { getDoctorById, getDoctors } from "#db/queries/doctors";
import { getPatientsByDoctorId } from "#db/queries/patients";

router.get("/", async (req, res) => {
  const doctors = await getDoctors();
  res.send(doctors);
});

router.param("id", async (req, res, next, id) => {
  const doctor = await getDoctorById(id);
  if (!doctor) return res.status(404).send("Doctor not found.");

  req.doctor = doctor;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.doctor);
});

router.get("/:id/appointments", async (req, res) => {
  const appointments = await getAppointmentsByDoctorId(req.doctor.id);
  res.send(appointments);
});

router.get("/:id/patients", async (req, res) => {
  const patients = await getPatientsByDoctorId(req.doctor.id);
  res.send(patients);
});
