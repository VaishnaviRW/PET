const hungerEl = document.getElementById("hunger");
const happinessEl = document.getElementById("happiness");
const energyEl = document.getElementById("energy");
const petImg = document.getElementById("pet");

let hunger = 50;
let happiness = 50;
let energy = 50;

// Buttons
document.getElementById("feedBtn").addEventListener("click", () => {
  hunger = Math.max(0, hunger - 10);
  happiness = Math.min(100, happiness + 5);
  updateStatus("eating");
});

document.getElementById("playBtn").addEventListener("click", () => {
  happiness = Math.min(100, happiness + 10);
  energy = Math.max(0, energy - 5);
  hunger = Math.min(100, hunger + 5);
  updateStatus("playing");
});

document.getElementById("sleepBtn").addEventListener("click", () => {
  energy = Math.min(100, energy + 15);
  hunger = Math.min(100, hunger + 10);
  updateStatus("sleeping");
});

function updateStatus(action) {
  hungerEl.textContent = hunger;
  happinessEl.textContent = happiness;
  energyEl.textContent = energy;

  // Pet animation
  petImg.classList.add("happy");
  setTimeout(() => petImg.classList.remove("happy"), 1000);
}

// Gradual decrease over time (simulate needs)
setInterval(() => {
  hunger = Math.min(100, hunger + 1);
  happiness = Math.max(0, happiness - 1);
  energy = Math.max(0, energy - 1);
  updateStatus();
}, 3000);
