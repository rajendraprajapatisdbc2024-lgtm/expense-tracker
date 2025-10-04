// script.js

// DOM Elements
const addBtn = document.getElementById('add-btn');
const categorySelect = document.getElementById('category-select');
const amountInput = document.getElementById('amount-input');
const dateInput = document.getElementById('date-input');
const expenseTableBody = document.getElementById('expense-table-body');
const totalAmountEl = document.getElementById('total-amount');

let expenses = []; // Array to hold expenses

// Add new expense
addBtn.addEventListener('click', () => {
  const category = categorySelect.value;
  const amount = parseFloat(amountInput.value);
  const date = dateInput.value;

  if (!amount || amount <= 0 || !date) {
    alert('Please enter valid amount and date!');
    return;
  }

  const expense = { id: Date.now(), category, amount, date };
  expenses.push(expense);

  renderExpenses();
  clearInputs();
});

// Render table
function renderExpenses() {
  expenseTableBody.innerHTML = '';

  let total = 0;

  expenses.forEach(expense => {
    total += expense.amount;

    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${expense.category}</td>
      <td>${expense.amount.toFixed(2)}</td>
      <td>${expense.date}</td>
      <td><button class="delete-btn" data-id="${expense.id}">Delete</button></td>
    `;

    expenseTableBody.appendChild(row);
  });

  totalAmountEl.textContent = total.toFixed(2);

  // Attach delete handlers
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'));
      deleteExpense(id);
    });
  });
}

// Delete expense
function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  renderExpenses();
}

// Clear input fields
function clearInputs() {
  amountInput.value = '';
  dateInput.value = '';
}
