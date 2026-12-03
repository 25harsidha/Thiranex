const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggle");
const meterFill = document.getElementById("meterFill");
const strengthText = document.getElementById("strengthText");
const suggestion = document.getElementById("suggestion");

const commonPasswords = new Set([
  "password", "password123", "123456", "123456789", "qwerty",
  "admin", "letmein", "iloveyou", "welcome", "abc123"
]);

const rules = [
  ["length", value => value.length >= 12],
  ["upper", value => /[A-Z]/.test(value)],
  ["lower", value => /[a-z]/.test(value)],
  ["number", value => /[0-9]/.test(value)],
  ["symbol", value => /[^A-Za-z0-9]/.test(value)],
  ["unique", value => !commonPasswords.has(value.toLowerCase())]
];

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;
  if (!value) {
    meterFill.style.width = "0";
    strengthText.textContent = "Strength: Not checked";
    suggestion.textContent = "Enter a password to see suggestions.";
    rules.forEach(([id]) => document.getElementById(id).classList.remove("pass"));
    return;
  }

  let score = 0;
  rules.forEach(([id, test]) => {
    const passed = test(value);
    document.getElementById(id).classList.toggle("pass", passed);
    if (passed) score++;
  });

  // Reward longer passwords; this is an educational estimate, not a guarantee.
  if (value.length >= 16) score = Math.min(6, score + 1);
  const percent = Math.min(100, (score / 6) * 100);
  meterFill.style.width = percent + "%";

  let level = "Weak";
  if (score >= 5) level = "Strong";
  else if (score >= 3) level = "Moderate";
  strengthText.textContent = `Strength: ${level} (${score}/6 checks passed)`;

  const tips = [];
  if (value.length < 12) tips.push("Use at least 12 characters");
  if (!/[A-Z]/.test(value)) tips.push("add an uppercase letter");
  if (!/[a-z]/.test(value)) tips.push("add a lowercase letter");
  if (!/[0-9]/.test(value)) tips.push("add a number");
  if (!/[^A-Za-z0-9]/.test(value)) tips.push("add a special character");
  if (commonPasswords.has(value.toLowerCase())) tips.push("avoid common passwords");
  suggestion.textContent = tips.length ? "Suggestions: " + tips.join("; ") + "." :
    "Good work! This password passes the basic checks. Make sure it is unique.";
});

toggleButton.addEventListener("click", () => {
  const hidden = passwordInput.type === "password";
  passwordInput.type = hidden ? "text" : "password";
  toggleButton.textContent = hidden ? "Hide" : "Show";
});
