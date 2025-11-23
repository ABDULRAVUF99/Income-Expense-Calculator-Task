let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editingId = null;

const form = document.getElementById("entry-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const entryList = document.getElementById("entry-list");
const resetBtn = document.getElementById("reset-btn");

const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const netBalance = document.getElementById("net-balance");

// Add or update entry
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (description && !isNaN(amount)) {
    if (editingId !== null) {
      // Update
      entries = entries.map((entry) =>
        entry.id === editingId ? { id: editingId, description, amount, type } : entry
      );
      editingId = null;
    } else {
      // Create
      entries.push({ id: Date.now(), description, amount, type });
    }

    saveAndRender();
    form.reset();
  }
});

// Edit entry
function editEntry(id) {
  const entry = entries.find((e) => e.id === id);
  descriptionInput.value = entry.description;
  amountInput.value = entry.amount;
  typeInput.value = entry.type;
  editingId = id;
}

// Delete entry
function deleteEntry(id) {
  entries = entries.filter((e) => e.id !== id);
  saveAndRender();
}

// Save to localStorage and render UI
function saveAndRender() {
  localStorage.setItem("entries", JSON.stringify(entries));
  renderList();
  updateTotals();
}

// Render entries
function renderList(filter = "all") {
  entryList.innerHTML = "";

  entries
    .filter((entry) => filter === "all" || entry.type === filter)
    .forEach((entry) => {
      const li = document.createElement("li");
      li.className = `entry ${entry.type}`;
      li.innerHTML = `
        ${entry.description}: ₹${entry.amount}
        <span>
          <button onclick="editEntry(${entry.id})">Edit</button>
          <button onclick="deleteEntry(${entry.id})">Delete</button>
        </span>
      `;
      entryList.appendChild(li);
    });
}

// Update totals
function updateTotals() {
  let income = 0,
      expense = 0;

  entries.forEach((e) => {
    if (e.type === "income") income += e.amount;
    else expense += e.amount;
  });

  totalIncome.textContent = income;
  totalExpense.textContent = expense;
  netBalance.textContent = income - expense;
}

// Filter entries
document.querySelectorAll('input[name="filter"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    renderList(radio.value);
  });
});

// Reset form
resetBtn.addEventListener("click", () => {
  form.reset();
  editingId = null;
});

// Initial load
saveAndRender();
