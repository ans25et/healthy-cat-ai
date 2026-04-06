function calculate() {
  let weight = document.getElementById("weight").value;
  let age = document.getElementById("age").value;
  let kittenAge = document.getElementById("kittenAge").value;
  let activity = document.getElementById("activity").value;
  let neutered = document.getElementById("neutered").value;
  let goal = document.getElementById("goal").value;

  if (!weight) {
    alert("Enter your cat's weight");
    return;
  }

  let kg = weight * 0.453592;
  let rer = 70 * Math.pow(kg, 0.75);

  let multiplier;
  let meals = "🍽 Split into 2–3 meals per day";
  let note = "";

  // 🐱 KITTEN LOGIC (FINAL FIX)
  if (age === "kitten") {

    meals = "🍽 Feed 3–4 small meals per day";

    if (kittenAge === "young") {
      multiplier = 3.5;
      note = "Young kittens (0–4 months) need very high calories for rapid growth.";
    }
    else if (kittenAge === "middle") {
      multiplier = 3.0;
      note = "Kittens (4–8 months) still need high calories but slightly less.";
    }
    else if (kittenAge === "older") {
      multiplier = 2.2;
      note = "Older kittens (8–12 months) transition toward adult needs.";
    }
    else {
      multiplier = 3.0;
      note = "Kitten age not specified. This is a general estimate.";
    }

    // ✅ FIXED minimum (300 kcal)
    if (rer * multiplier < 300) {
      multiplier = 300 / rer;
    }
  }

  // 🐱 ADULT
  else if (age === "adult") {
    multiplier = 1.2;

    if (neutered === "yes") multiplier *= 0.9;
    else multiplier *= 1.1;

    if (activity === "outdoor") multiplier *= 1.2;
  }

  // 🐱 SENIOR
  else {
    multiplier = 1.1;
    note = "Senior cats may need fewer calories and closer monitoring.";
  }

  // 🎯 GOAL
  if (goal === "lose") multiplier *= 0.8;
  if (goal === "gain") multiplier *= 1.2;

  let calories = rer * multiplier;
  let cups = calories / 300;

  // 🧠 SMART STATUS
  let status = "";
  let statusClass = "";
  let fillWidth = 50;

  if (age === "kitten") {
    status = "Growing Kitten";
    statusClass = "ideal";
    fillWidth = 60;
  } 
  else {
    if (weight < 8) {
      status = "Underweight";
      statusClass = "under";
      fillWidth = 30;
    } else if (weight <= 12) {
      status = "Ideal Weight";
      statusClass = "ideal";
      fillWidth = 60;
    } else {
      status = "Overweight";
      statusClass = "over";
      fillWidth = 90;
    }
  }

  document.getElementById("result").innerHTML = `
    <div class="card">

      <h3>🐱 Personalized Feeding Plan</h3>

      <p>
        Based on your cat being ${age}, ${activity}, 
        and ${neutered === "yes" ? "spayed/neutered" : "not neutered"}.
      </p>

      <div class="status ${statusClass}">${status}</div>

      <div class="bar">
        <div class="fill ${statusClass}" style="width:${fillWidth}%"></div>
      </div>

      <div class="divider"></div>

      <div class="info">
        <p><strong>Daily Calories</strong></p>
        <h2>${calories.toFixed(0)} kcal</h2>
      </div>

      <div class="info">
        <p><strong>Food Amount</strong></p>
        <h2>${cups.toFixed(2)} cups/day</h2>
      </div>

      <p class="meals">${meals}</p>
      <p class="note">${note}</p>

      <div class="divider"></div>

      <p class="vet">
        🩺 This is a starting estimate. Consult your veterinarian for personalized care.
      </p>

      <p class="note">
        Based on ~300 kcal per cup. Monitor weight and adjust as needed.
      </p>

    </div>
  `;
}