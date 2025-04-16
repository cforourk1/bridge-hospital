import express from "express";
const router = express.Router();
export default router;

import { getAppointmentsByDoctorId } from "#db/queries/appointments";
import { getDoctorById, getDoctors } from "#db/queries/doctors";
import { getPatientsByDoctorId } from "#db/queries/patients";

router.route("/").get(async (req, res) => {
  const doctors = await getDoctors();
  res.send(doctors);
});

router.param("id", async (req, res, next, id) => {
  const doctor = await getDoctorById(id);
  if (!doctor) return res.status(404).send("Doctor not found.");

  req.doctor = doctor;
  next();
});

router.route("/:id").get((req, res) => {
  res.send(req.doctor);
});

router.route("/:id/appointments").get(async (req, res) => {
  const appointments = await getAppointmentsByDoctorId(req.doctor.id);
  res.send(appointments);
});

router.route("/:id/patients").get(async (req, res) => {
  const doctors = await getPatientsByDoctorId(req.doctor.id);
  res.send(doctors);
});
