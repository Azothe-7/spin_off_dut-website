
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";

    const greeting = `Welcome, ${user.name}! (Role: ${user.role.toUpperCase()})`;

    if (user.role === "patient") {
      document.getElementById("patientDashboard").style.display = "block";
      document.getElementById("patientGreeting").innerText = greeting;
    } else if (user.role === "doctor") {
      document.getElementById("doctorDashboard").style.display = "block";
      document.getElementById("doctorGreeting").innerText = greeting;
    } else if (user.role === "admin") {
      document.getElementById("adminDashboard").style.display = "block";
      document.getElementById("adminGreeting").innerText = greeting;
    }
  } else {
    alert("Invalid login credentials.");
  }
}

function saveData() {
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function loadData() {
  users = JSON.parse(localStorage.getItem("users")) || [];
  appointments = JSON.parse(localStorage.getItem("appointments")) || [];
}


let users = [];
let appointments = [];
let currentUser = null;

loadData();

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function showLogin() {
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
}


function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("role").value;

  if (name && email && password) {
  
    if (users.some(u => u.email === email)) {
      alert("Account already exists. Please log in.");
      showLogin();
      return;
    }

    users.push({ name, email, password, role });
    saveData();
    alert("Registered successfully! Please login.");
    showLogin();
  } else {
    alert("Please fill all fields.");
  }
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    currentUser = user;
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";

    if (user.role === "patient") {
      document.getElementById("patientDashboard").style.display = "block";
    } else if (user.role === "doctor") {
      document.getElementById("doctorDashboard").style.display = "block";
    } else if (user.role === "admin") {
      document.getElementById("adminDashboard").style.display = "block";
    }
  } else {
    alert("Invalid login credentials.");
  }
}

function logout() {
  currentUser = null;
  document.getElementById("patientDashboard").style.display = "none";
  document.getElementById("doctorDashboard").style.display = "none";
  document.getElementById("adminDashboard").style.display = "none";
  showLogin();
}


function showSection(action) {
  const section = document.getElementById("patientSection");
  if (action === "book") {
    section.innerHTML = `
      <h3>Book Appointment</h3>
      <input type="text" id="doctorName" placeholder="Doctor Name">
      <input type="date" id="appointmentDate">
      <input type="time" id="appointmentTime">
      <button onclick="bookAppointment()">Confirm Booking</button>
    `;
  } else if (action === "view") {
    displayAppointments();
  } else if (action === "cancel") {
    displayAppointments(true);
  }
}

function bookAppointment() {
  const doctor = document.getElementById("doctorName").value;
  const date = document.getElementById("appointmentDate").value;
  const time = document.getElementById("appointmentTime").value;

  if (doctor && date && time) {
    appointments.push({
      patient: currentUser.name,
      doctor,
      date,
      time,
      status: "Pending"
    });
    saveData();
    alert("Appointment booked successfully!");
    displayAppointments();
  } else {
    alert("Please fill all fields to book an appointment.");
  }
}

function displayAppointments(showCancel = false) {
  const section = document.getElementById("patientSection");
  let userAppointments = appointments.filter(a => a.patient === currentUser.name);

  if (userAppointments.length === 0) {
    section.innerHTML = "<h3>No appointments found.</h3>";
    return;
  }

  let html = "<h3>Your Appointments</h3><ul>";
  userAppointments.forEach((appt, index) => {
    html += `<li>
      Doctor: ${appt.doctor}, Date: ${appt.date}, Time: ${appt.time}, Status: ${appt.status}
      ${showCancel ? `<button onclick="cancelAppointment(${index})">Cancel</button>` : ""}
    </li>`;
  });
  html += "</ul>";

  section.innerHTML = html;
}

function cancelAppointment(index) {
  let userAppointments = appointments.filter(a => a.patient === currentUser.name);
  let apptToCancel = userAppointments[index];

  appointments = appointments.filter(
    a =>
      !(
        a.patient === apptToCancel.patient &&
        a.date === apptToCancel.date &&
        a.time === apptToCancel.time
      )
  );

  saveData();
  alert("Appointment cancelled successfully.");
  displayAppointments(true);
}


function showDoctorAppointments() {
  const section = document.getElementById("doctorSection");
  let doctorAppointments = appointments.filter(
    a => a.doctor.toLowerCase() === currentUser.name.toLowerCase()
  );

  if (doctorAppointments.length === 0) {
    section.innerHTML = "<h3>No appointments assigned yet.</h3>";
    return;
  }

  let html = "<h3>Your Appointments</h3><ul>";
  doctorAppointments.forEach((appt, index) => {
    html += `<li>
      Patient: ${appt.patient}, Date: ${appt.date}, Time: ${appt.time}, Status: ${appt.status}
      <button onclick="updateStatus(${index}, 'Completed')">Mark Completed</button>
      <button onclick="updateStatus(${index}, 'Pending')">Mark Pending</button>
    </li>`;
  });
  html += "</ul>";

  section.innerHTML = html;
}

function updateStatus(index, newStatus) {
  let doctorAppointments = appointments.filter(
    a => a.doctor.toLowerCase() === currentUser.name.toLowerCase()
  );

  let appt = doctorAppointments[index];
  let apptIndex = appointments.findIndex(
    a =>
      a.patient === appt.patient &&
      a.date === appt.date &&
      a.time === appt.time &&
      a.doctor === appt.doctor
  );

  if (apptIndex > -1) {
    appointments[apptIndex].status = newStatus;
    saveData();
    alert(`Appointment marked as ${newStatus}.`);
    showDoctorAppointments();
  }
}


function manageUsers() {
  let html = "<h3>Manage Users</h3><ul>";
  users.forEach(u => {
    html += `<li>${u.role.toUpperCase()}: ${u.name} (${u.email})</li>`;
  });
  html += "</ul>";
  document.getElementById("adminSection").innerHTML = html;
}

function viewReports() {
  let totalPatients = users.filter(u => u.role === "patient").length;
  let totalDoctors = users.filter(u => u.role === "doctor").length;
  let totalAppointments = appointments.length;

  document.getElementById("adminSection").innerHTML = `
    <h3>Reports</h3>
    <p>Total Patients: ${totalPatients}</p>
    <p>Total Doctors: ${totalDoctors}</p>
    <p>Total Appointments: ${totalAppointments}</p>
  `;
}
function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("role").value;

  if (name && email && password) {
    // check if account already exists
    if (users.some(u => u.email === email)) {
      alert("⚠️ This email is already registered. Please log in instead.");
      showLogin();
      return;
    }

    users.push({ name, email, password, role });
    saveData();
    alert("✅ Registered successfully! Please login.");
    showLogin();
  } else {
    alert("⚠️ Please fill in all fields.");
  }
}
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = users.find(u => u.email === email);

  if (!user) {
    alert("❌ No account found with this email. Please register first.");
    return;
  }

  if (user.password !== password) {
    alert("❌ Wrong password. Please try again.");
    return;
  }

  // if login successful
  currentUser = user;
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "none";

  // greeting message
  const greeting = `Welcome, ${user.name}! (Role: ${user.role.toUpperCase()})`;

  if (user.role === "patient") {
    document.getElementById("patientDashboard").style.display = "block";
    document.getElementById("patientGreeting").innerText = greeting;
  } else if (user.role === "doctor") {
    document.getElementById("doctorDashboard").style.display = "block";
    document.getElementById("doctorGreeting").innerText = greeting;
  } else if (user.role === "admin") {
    document.getElementById("adminDashboard").style.display = "block";
    document.getElementById("adminGreeting").innerText = greeting;
  }
}
