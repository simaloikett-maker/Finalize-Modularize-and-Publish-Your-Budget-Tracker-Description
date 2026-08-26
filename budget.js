export function calculateTotal(expenses) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return Math.round(total * 100) / 100;
}

export function renderExpenses(expenses) {
  const tableBody = document.getElementById("expensesTableBody");
  const totalAmount = document.getElementById("totalAmount");

  tableBody.replaceChildren();

  expenses.forEach((expense) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const categoryCell = document.createElement("td");

    nameCell.textContent = expense.name;
    amountCell.textContent = `$${expense.amount.toFixed(2)}`;
    categoryCell.textContent = expense.category;
    row.append(nameCell, amountCell, categoryCell);
    tableBody.appendChild(row);
  });

  totalAmount.textContent = `$${calculateTotal(expenses).toFixed(2)}`;
}