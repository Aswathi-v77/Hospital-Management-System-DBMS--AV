function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const role = localStorage.getItem("role");

  // SIMPLE DEMO CREDENTIALS
  if (username === "admin" && password === "admin123") {
    window.location.href = "admin.html";
  }
  else if (username === "patient" && password === "patient123") {
    window.location.href = "patient.html";
  }
  else if (username === "doctor" && password === "doctor123") {
    window.location.href = "doctor.html";
  }
  else if (username === "reception" && password === "reception123") {
    window.location.href = "receptionist.html";
  }
  else {
    alert("Invalid Username or Password");
  }
}
