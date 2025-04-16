import db from "#db/client";

export async function createAppointment(patientId, doctorId, date, reason) {
  const sql = `
  INSERT INTO appointments
    (patient_id, doctor_id, date, reason)
  VALUES
    ($1, $2, $3, $4)
  RETURNING *
  `;
  const {
    rows: [appointment],
  } = await db.query(sql, [patientId, doctorId, date, reason]);
  return appointment;
}

export async function getAppointments() {
  // TODO
}

export async function getAppointmentsByPatientId(id) {
  const sql = `
  SELECT *
  FROM appointments
  WHERE patient_id = $1
  `;
  const { rows: appointments } = await db.query(sql, [id]);
  return appointments;
}

export async function getAppointmentsByDoctorId(id) {
  // TODO
}
