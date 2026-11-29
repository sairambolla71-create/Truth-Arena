
const claimInput = document.getElementById("claim");
const charCount = document.getElementById("char-count");
const checkButton = document.getElementById("check-btn");
const clearButton = document.getElementById("clear-btn");
const result = document.getElementById("result");

claimInput.addEventListener("input", () => {
  charCount.textContent = `${claimInput.value.length} / 2000`;
});

clearButton.addEventListener("click", () => {
  claimInput.value = "";
  charCount.textContent = "0 / 2000";
  result.classList.add("hidden");
  claimInput.focus();
});

checkButton.addEventListener("click", () => {
  const claim = claimInput.value.trim();

  if (!claim) {
    result.innerHTML =
      "<h3>Please enter a claim first.</h3>" +
      "<p>Paste a headline or message into the box above.</p>";
    result.classList.remove("hidden");
    claimInput.focus();
    return;
  }

  result.innerHTML = `
    <h3>Review checklist — not a verdict</h3>
    <p><strong>Claim received:</strong> ${
      escapeHTML(claim.slice(0, 300))
    }${claim.length > 300 ? "…" : ""}</p>
    <p>This demo cannot determine whether the claim is true or false.</p>
    <ul>
      <li>Find the original source and publication date.</li>
      <li>Look for an official notice or primary document.</li>
      <li>Compare two credible, independent sources.</li>
      <li>Check images, quotes, and context.</li>
    </ul>
    <p><strong>Next step:</strong> Verify the evidence before sharing.</p>
  `;

  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}
