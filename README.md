# Bridge Hospital

The Bridge Hospital is having difficulty managing their patient records; luckily,
you're a database expert and can build a robust API for them in no time!

## Define a many-many relationship

![](schema.svg)

<details>
<summary>See DBML</summary>

```dbml
table patients {
  id serial [pk]
  name text [not null]
}

table appointments {
  id serial [pk]
  patient_id integer [not null]
  doctor_id integer [not null]
  date date [not null]
  reason text [not null]
}

table doctors {
  id serial [pk]
  name text [not null]
  specialty text [not null]
}

Ref: patients.id < appointments.patient_id [delete: cascade]
Ref: doctors.id < appointments.doctor_id [delete: cascade]
```

</details>

Patients and doctors have a **many-to-many (M-N)** relationship. In other words, 1
patient can have many doctors, and 1 doctor can have many patients. In relational
databases, this type of relationship is represented with a **junction table**.

Refer to the schema above as well as the files in `db/` to answer the following
questions.

1. What is the junction table connecting patients and doctors?
2. What are the two foreign key constraints of `appointments`?
3. What is the type of relationship (1-1, 1-N, M-N) between patients and
   appointments?
4. What is the type of relationship between doctors and appointments?
5. What happens to related appointments when a patient is deleted from the database?

## Serve related data

We've seen examples of including related records in our API endpoint responses.
Another approach is to instead serve that data at separate endpoints.

6. Create the database and run the reset script to initialize it.\
   `createdb hospital`\
   `npm run db:reset`
7. Describe the expected request and response of each endpoint defined in
   `api/patients.js`.
8. What does the `DISTINCT` keyword do in the SQL query of `getDoctorsByPatientId()`?
9. Describe the expected request and response of each endpoint defined in
   `api/doctors.js`.

Use the provided code as reference to complete the following queries:

10. `getAppointmentsByDoctorId()` returns an array of appointments related to the
    doctor specified by the given id.
11. `getPatientsByDoctorId()` returns an array of patients related to the doctor
    specified by the given id.
12. `getAppointments()` sends an array of all appointments.
    - The name of the related patient is also included as `patient_name`.
    - The name of the related doctor is also included as `doctor_name`.

## Send error messages with a centralized error handler

Let's take a look at the route handler for `POST /appointments`.

13. What happens if the request does not have a body?
14. What happens if the request body does not contain all of the required fields?
15. What might go wrong even if the request body _does_ contain all of the required
    fields?

We could continue to add more conditionals for better input validation... but
PostgreSQL is already doing some of that for us! If we try to run an invalid query,
an error will be thrown with a [five-character error code](https://www.postgresql.org/docs/current/errcodes-appendix.html).

16. Another error-handling middleware is defined in `app.js`. What does the `23505`
    error code indicate?
17. In the event of a 23505 error, what response is sent to the client?
18. What happens if the error code is not 23505 or if the error does not have a code?
19. Run `npm run test`, which will guide you through handling some more error codes.
    After each test case fails, you will see details about the corresponding PostgreSQL
    error printed in the terminal (you might have to scroll up). Use that information
    to handle more errors until all test cases pass.

> [!TIP]
>
> Not every PostgreSQL error has a `detail`! You can also send the error `message`, or
> write your own.
