document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");

  if (!form) {
    console.error("Login form not found!");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop refresh

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Get stored signup data
    const storedData = localStorage.getItem("sellerData");

    if (!storedData) {
      alert("⚠ No seller found! Please sign up first.");
      return;
    }

    const seller = JSON.parse(storedData);

    // Compare login credentials
    if (email === seller.email && password === seller.password) {
      alert("✅ Login successful! Redirecting to seller portal...");
      // Redirect to seller portal
      window.location.href = "seller-portal.html";
    } else {
      alert("❌ Wrong email or password. Please try again.");
    }
  });
});