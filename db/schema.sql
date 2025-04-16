DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS doctors;
DROP TABLE IF EXISTS patients;

CREATE TABLE patients (
  id serial PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE doctors (
  id serial PRIMARY KEY,
  name text NOT NULL,
  specialty text NOT NULL
);

CREATE TABLE appointments (
  id serial PRIMARY KEY,
  patient_id integer NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  doctor_id integer NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  date date NOT NULL,
  reason text NOT NULL
);
