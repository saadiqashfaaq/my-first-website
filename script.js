// ===============================
// THEME TOGGLE (Background Color)
// ===============================
let isBlueTheme = false;

function changeTheme() {
  if (isBlueTheme) {
    document.body.style.backgroundColor = "#f5f5f5";
  } else {
    document.body.style.backgroundColor = "#e0f2fe";
  }

  isBlueTheme = !isBlueTheme;
}

// ===============================
// SHOW / HIDE TEXT
// ===============================
function toggleText() {
  const text = document.getElementById("secretText");

  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
}

// ===============================
// CHANGE TEXT (TOGGLE)
// ===============================
let textChanged = false;

function changeText() {
  const text = document.getElementById("statusText");

  if (textChanged) {
    text.innerText = "JavaScript is not running yet.";
  } else {
    text.innerText = "✅ JavaScript is working perfectly!";
  }

  textChanged = !textChanged;
}
function showGreeting() {
  let name = "Saadiq";

  console.log("Button clicked");  // 👈 test line

  document.getElementById("greetingText").innerText =
    "Hello " + name + "!";
}

function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age === "") {
    document.getElementById("ageResult").innerText =
      "⚠️ Please enter your age";
  } else if (age >= 18) {
    document.getElementById("ageResult").innerText =
      "✅ You are an adult";
  } else {
    document.getElementById("ageResult").innerText =
      "❌ You are a minor";
  }
}
