import db from "#db/client";

import { createPatient } from "#db/queries/patients";
import { createDoctor } from "#db/queries/doctors";
import { createAppointment } from "#db/queries/appointments";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 5; i++) {
    await createPatient("Patient " + i);
    await createDoctor("Doctor " + i, "Specialty " + ((i % 2) + 1));
  }
  for (let i = 1; i <= 15; i++) {
    const patientId = 1 + Math.floor(Math.random() * 5);
    const doctorId = 1 + Math.floor(Math.random() * 5);
    await createAppointment(patientId, doctorId, "3003-03-30", "Reason " + i);
  }
}
