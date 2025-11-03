// Function to move to the next step
function nextStep(step) {
  const currentStep = document.querySelector('.step.active');
  const nextStep = document.getElementById('step' + step);

  // Validation before moving to step 2
  if (step === 2) {
    const cnic = document.getElementById("cnic").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const cnicPattern = /^\d{5}-\d{7}-\d{1}$/;
    const contactPattern = /^\+92\d{10}$/;

    if (!cnicPattern.test(cnic)) {
      alert("Please enter CNIC in correct format: 00000-0000000-0");
      return;
    }
    if (!contactPattern.test(contact)) {
      alert("Please enter phone number in format: +92XXXXXXXXXX");
      return;
    }

    // Check file uploads
    const cnicImage = document.getElementById("cnicImage").files.length;
    const logoImage = document.getElementById("logoImage").files.length;
    if (cnicImage === 0 || logoImage === 0) {
      alert("Please upload both CNIC and Logo images.");
      return;
    }
  }

  // Validation before moving to step 4
  if (step === 4) {
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;
    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    // Save data to localStorage
    saveData();
  }

  currentStep.classList.remove('active');
  nextStep.classList.add('active');
}

// Function to move back a step
function prevStep(step) {
  const currentStep = document.querySelector('.step.active');
  const prevStep = document.getElementById('step' + step);
  currentStep.classList.remove('active');
  prevStep.classList.add('active');
}

// Function to filter bank/wallet names
function filterBanks() {
  const input = document.getElementById("searchBank").value.toLowerCase();
  const select = document.getElementById("bankName");
  const options = select.options;
  for (let i = 0; i < options.length; i++) {
    const txt = options[i].text.toLowerCase();
    options[i].style.display = txt.includes(input) ? "" : "none";
  }
}

// Function to save signup data locally
function saveData() {
  const data = {
    brandName: document.getElementById("brandName").value,
    ownerName: document.getElementById("ownerName").value,
    contact: document.getElementById("contact").value,
    email: document.getElementById("email").value,
    pickupAddress: document.getElementById("pickupAddress").value,
    cnic: document.getElementById("cnic").value,
    bankName: document.getElementById("bankName").value,
    accountTitle: document.getElementById("accountTitle").value,
    accountNumber: document.getElementById("accountNumber").value,
    iban: document.getElementById("iban").value,
    branchName: document.getElementById("branchName").value,
    password: document.getElementById("password").value
  };

  localStorage.setItem("sellerData", JSON.stringify(data));
  console.log("Seller Data Saved:", data);
}