// Navigation between sections
const dashboardLink = document.getElementById("dashboardLink");
const bookingLink = document.getElementById("bookingLink");
const profileLink = document.getElementById("profileLink");

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  pages.forEach(page => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

dashboardLink.addEventListener("click", () => showPage("dashboard"));
bookingLink.addEventListener("click", () => showPage("booking"));
profileLink.addEventListener("click", () => showPage("profile"));

// New Shipment Form
const newShipmentBtn = document.getElementById("newShipmentBtn");
const shipmentFormContainer = document.getElementById("shipmentFormContainer");
const shipmentForm = document.getElementById("shipmentForm");
const shipmentsTableBody = document.getElementById("shipmentsTableBody");

newShipmentBtn.addEventListener("click", () => {
  shipmentFormContainer.style.display =
    shipmentFormContainer.style.display === "none" ? "block" : "none";
});

// Handle Shipment Submission
shipmentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const referenceNo = shipmentForm.querySelectorAll("input")[0].value;
  const firstName = shipmentForm.querySelectorAll("input")[2].value;
  const lastName = shipmentForm.querySelectorAll("input")[3].value;
  const city = shipmentForm.querySelectorAll("input")[7].value;
  const trackingNumber = "TRK" + Math.floor(100000 + Math.random() * 900000);

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${referenceNo}</td>
    <td>${firstName} ${lastName}</td>
    <td>${city}</td>
    <td>${trackingNumber}</td>
  `;
  shipmentsTableBody.appendChild(row);

  shipmentForm.reset();
  shipmentFormContainer.style.display = "none";
});

// Change Password (dummy)
document.getElementById("changePasswordBtn").addEventListener("click", () => {
  alert("Password changed successfully (dummy function)");
});

// --- Dashboard Data Simulation ---
let shipments = JSON.parse(localStorage.getItem("shipments")) || [];

// When new shipment is added, also save to localStorage
shipmentForm.addEventListener("submit", function () {
  const newShipment = {
    referenceNo: shipmentForm.querySelectorAll("input")[0].value,
    city: shipmentForm.querySelectorAll("input")[7].value,
    amount: Number(shipmentForm.querySelectorAll("input")[8].value),
    status: ["Delivered", "Returned", "Pending"][Math.floor(Math.random() * 3)],
    date: new Date().toISOString().split("T")[0]
  };
  shipments.push(newShipment);
  localStorage.setItem("shipments", JSON.stringify(shipments));
  updateDashboard();
});

// --- Update Dashboard Function ---
function updateDashboard(from = null, to = null) {
  let filtered = shipments;
  if (from && to) {
    filtered = shipments.filter(s => s.date >= from && s.date <= to);
  }

  const total = filtered.length;
  const delivered = filtered.filter(s => s.status === "Delivered").length;
  const returned = filtered.filter(s => s.status === "Returned").length;
  const totalCOD = filtered.reduce((sum, s) => sum + (s.amount || 0), 0);

  document.getElementById("totalShipments").textContent = total;
  document.getElementById("deliveredCount").textContent = delivered;
  document.getElementById("returnedCount").textContent = returned;
  document.getElementById("totalCOD").textContent = totalCOD.toLocaleString();
}

// --- Filter Button ---
document.getElementById("filterBtn").addEventListener("click", () => {
  const from = document.getElementById("fromDate").value;
  const to = document.getElementById("toDate").value;
  updateDashboard(from, to);
});

// Initialize on page load
updateDashboard();  
// --- Password Change Feature ---
const changePasswordForm = document.getElementById("changePasswordForm");
if (changePasswordForm) {
  changePasswordForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirm = document.getElementById("confirmPassword").value;
    const message = document.getElementById("passwordMessage");

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (!currentUser) {
      message.textContent = "No user logged in!";
      message.style.color = "red";
      return;
    }

    // Check current password
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex === -1) {
      message.textContent = "User not found!";
      message.style.color = "red";
      return;
    }

    if (users[userIndex].password !== current) {
      message.textContent = "Current password is incorrect.";
      message.style.color = "red";
      return;
    }

    if (newPass !== confirm) {
      message.textContent = "New passwords do not match.";
      message.style.color = "red";
      return;
    }

    // Update password
    users[userIndex].password = newPass;
    localStorage.setItem("users", JSON.stringify(users));

    // Update current user data too
    currentUser.password = newPass;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    message.textContent = "Password updated successfully!";
    message.style.color = "green";

    // Clear form
    changePasswordForm.reset();
  });
}
// --- Logout Functionality ---
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html"; // redirect to login page
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const newShipmentBtn = document.getElementById("newShipmentBtn");
  const shipmentFormContainer = document.getElementById("shipmentFormContainer");
  const shipmentForm = document.getElementById("shipmentForm");
  const shipmentList = document.getElementById("shipmentList");

  // Load saved shipments
  const shipments = JSON.parse(localStorage.getItem("shipments")) || [];

  function renderShipments() {
    shipmentList.innerHTML = "";
    if (shipments.length === 0) {
      shipmentList.innerHTML = "<p>No shipments yet.</p>";
      return;
    }
    shipments.forEach((s, index) => {
      const item = document.createElement("div");
      item.classList.add("shipment-item");
      item.innerHTML = `
        <p><strong>${s.referenceNo}</strong> — ${s.city}</p>
        <p>Consignee: ${s.firstName} (${s.trackingNo})</p>
      `;
      shipmentList.appendChild(item);
    });
  }

  renderShipments();

  newShipmentBtn.addEventListener("click", () => {
    shipmentFormContainer.style.display = "block";
  });

  shipmentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newShipment = {
      referenceNo: shipmentForm.referenceNo.value,
      city: shipmentForm.city.value,
      firstName: shipmentForm.firstName.value,
      trackingNo: "TRK" + Math.floor(Math.random() * 1000000),
    };
    shipments.push(newShipment);
    localStorage.setItem("shipments", JSON.stringify(shipments));
    renderShipments();
    shipmentForm.reset();
    shipmentFormContainer.style.display = "none";
  });
});