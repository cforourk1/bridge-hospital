import db from "#db/client";

export async function createDoctor(name, specialty) {
  const sql = `
  INSERT INTO doctors
    (name, specialty)
  VALUES
    ($1, $2)
  RETURNING *
  `;
  const {
    rows: [doctor],
  } = await db.query(sql, [name, specialty]);
  return doctor;
}

export async function getDoctors() {
  const sql = `
  SELECT *
  FROM doctors
  `;
  const { rows: doctors } = await db.query(sql);
  return doctors;
}

export async function getDoctorById(id) {
  const sql = `
  SELECT *
  FROM doctors
  WHERE id = $1
  `;
  const {
    rows: [doctor],
  } = await db.query(sql, [id]);
  return doctor;
}

export async function getDoctorsByPatientId(id) {
  const sql = `
  SELECT DISTINCT doctors.*
  FROM
    appointments
    JOIN doctors ON appointments.doctor_id = doctors.id
    JOIN patients ON appointments.patient_id = patients.id
  WHERE
    patients.id = $1
  `;
  const { rows: doctors } = await db.query(sql, [id]);
  return doctors;
}
