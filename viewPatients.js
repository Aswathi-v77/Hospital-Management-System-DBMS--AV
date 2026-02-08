fetch("http://localhost:3000/patients")
  .then(response => response.json())
  .then(data => {
    const tableBody = document.getElementById("patientTable");

    data.forEach(patient => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${patient.PATIENT_ID}</td>
        <td>${patient.PATIENT_NAME}</td>
        <td>${patient.AGE}</td>
        <td>${patient.GENDER}</td>
        <td>${patient.DISEASE}</td>
      `;

      tableBody.appendChild(row);
    });
  })
  .catch(error => {
    console.error("Error fetching patients:", error);
  });
