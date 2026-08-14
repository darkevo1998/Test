const statusEl = document.getElementById("js-status");
const countEl = document.getElementById("count");
const countBtn = document.getElementById("count-btn");
const resetBtn = document.getElementById("reset-btn");

let count = 0;

statusEl.textContent = "JavaScript is working.";
statusEl.classList.add("ok");

countBtn.addEventListener("click", () => {
  count += 1;
  countEl.textContent = String(count);
});

resetBtn.addEventListener("click", () => {
  count = 0;
  countEl.textContent = "0";
});
