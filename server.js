// ================== IMPORTS ==================
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const oracledb = require("oracledb");
const path = require("path"); // <-- added

// ================== ORACLE THICK MODE ==================
oracledb.initOracleClient({
  libDir: "C:\\oracle\\instantclient_19_29"
});

// IMPORTANT: This makes rows return as objects
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

// ================== APP SETUP ==================
const app = express();
app.use(cors());
app.use(bodyParser.json());

// ================== SERVE FRONTEND ==================
app.use(express.static(path.join(__dirname, "hospital-frontend"))); // <-- added
app.use(express.static(__dirname + '/hospital-frontend'));
// ================== DB CONFIG ==================
const dbConfig = {
  user: "system",
  password: "1234",
  connectString: "localhost:1521/XE"
};

// ================== TEST DB ==================
app.get("/test-db", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_patients",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});

// =================================================
// ================= PATIENT APIs =================
// =================================================

// ADD PATIENT
app.post("/addPatient", async (req, res) => {
  const { patient_id, patient_name, age, gender, disease } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `INSERT INTO hospital_patients 
       (patient_id, patient_name, age, gender, disease)
       VALUES (:1, :2, :3, :4, :5)`,
      [patient_id, patient_name, age, gender, disease],
      { autoCommit: true }
    );
    res.send("Patient added successfully");
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// VIEW PATIENTS
app.get("/viewPatients", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_patients",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// UPDATE PATIENT
app.put("/updatePatient", async (req, res) => {
  const { patient_id, disease } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      "UPDATE hospital_patients SET disease = :1 WHERE patient_id = :2",
      [disease, patient_id],
      { autoCommit: true }
    );
    res.send("Patient updated");
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// DELETE PATIENT
app.delete("/deletePatient/:id", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      "DELETE FROM hospital_patients WHERE patient_id = :1",
      [req.params.id],
      { autoCommit: true }
    );
    res.send("Patient deleted");
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// SEARCH PATIENT
app.get("/searchPatient/:id", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_patients WHERE patient_id = :1",
      [req.params.id],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// =================================================
// ================= DOCTOR APIs ==================
// =================================================

app.post("/addDoctor", async (req, res) => {
  const { doctor_id, doctor_name, specialization, phone, experience } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `INSERT INTO hospital_doctors 
       VALUES (:1, :2, :3, :4, :5)`,
      [doctor_id, doctor_name, specialization, phone, experience],
      { autoCommit: true }
    );
    res.send("Doctor added successfully");
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

app.get("/viewDoctors", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_doctors",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// =================================================
// ============== RECEPTIONIST APIs ===============
// =================================================

app.post("/addReceptionist", async (req, res) => {
  const { receptionist_id, receptionist_name, shift, phone, desk_number } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `INSERT INTO hospital_receptionists 
       VALUES (:1, :2, :3, :4, :5)`,
      [receptionist_id, receptionist_name, shift, phone, desk_number],
      { autoCommit: true }
    );
    res.send("Receptionist added successfully");
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

app.get("/viewReceptionists", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_receptionists",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// VIEW APPOINTMENTS

app.get("/viewAppointments", async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      "SELECT * FROM hospital_appointments",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    if (conn) await conn.close();
  }
});

// ================== START SERVER ==================
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
