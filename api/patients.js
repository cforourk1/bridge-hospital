import express from "express";
const router = express.Router();
export default router;

import { getAppointmentsByPatientId } from "#db/queries/appointments";
import { getDoctorsByPatientId } from "#db/queries/doctors";
import { getPatientById, getPatients } from "#db/queries/patients";

router.get("/", async (req, res) => {
  const patients = await getPatients();
  res.send(patients);
});

router.param("id", async (req, res, next, id) => {
  const patient = await getPatientById(id);
  if (!patient) return res.status(404).send("Patient not found.");

  req.patient = patient;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.patient);
});

router.get("/:id/appointments", async (req, res) => {
  const appointments = await getAppointmentsByPatientId(req.patient.id);
  res.send(appointments);
});

router.get("/:id/doctors", async (req, res) => {
  const doctors = await getDoctorsByPatientId(req.patient.id);
  res.send(doctors);
});
