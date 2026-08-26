const API_BASE_URL = window.SPENDWISE_API_URL || "http://127.0.0.1:8000/api";
const state = { token: sessionStorage.getItem("spendwiseToken"), expenses: [] };

const elements = {
  loginSection: document.getElementById("loginSection"),
  loginForm: document.getElementById("loginForm"),
  loginMessage: document.getElementById("loginMessage"),
  expenseForm: document.getElementById("expenseForm"),
  tableBody: document.getElementById("expensesTableBody"),
  totalAmount: document.getElementById("totalAmount"),
};

function setMessage(message, isError = false) {
  elements.loginMessage.textContent = message;
  elements.loginMessage.classList.toggle("is-error", isError);
}

function calculateTotal(expenses) {
  return expenses.reduce((total, expense) => total + Number(expense.amount), 0);
}

function renderExpenses(expenses) {
  elements.tableBody.replaceChildren();
  expenses.forEach((expense) => {
    const row = document.createElement("tr");
    [expense.description, `$${Number(expense.amount).toFixed(2)}`, expense.category].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    elements.tableBody.appendChild(row);
  });
  elements.totalAmount.textContent = `$${calculateTotal(expenses).toFixed(2)}`;
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Token ${state.token}`, ...(options.headers || {}) },
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.detail || "The API request failed.");
  }
  return response.json();
}

async function loadExpenses(query = "") {
  const payload = await apiRequest(`/expenses/${query}`);
  state.expenses = payload.results || payload;
  renderExpenses(state.expenses);
}

elements.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMessage("Signing in...");
  try {
    const response = await fetch(`${API_BASE_URL}/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: document.getElementById("username").value, password: document.getElementById("password").value }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Invalid login.");
    state.token = payload.token;
    sessionStorage.setItem("spendwiseToken", state.token);
    elements.loginSection.classList.add("is-authenticated");
    setMessage(`Signed in as ${payload.username}.`);
    await loadExpenses();
  } catch (error) {
    setMessage(error.message, true);
  }
});

elements.expenseForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.token) {
    setMessage("Sign in before adding an expense.", true);
    return;
  }
  const payload = {
    description: document.getElementById("expenseName").value.trim(),
    amount: document.getElementById("expenseAmount").value,
    category: document.getElementById("expenseCategory").value.toLowerCase(),
  };
  try {
    await apiRequest("/expenses/", { method: "POST", body: JSON.stringify(payload) });
    elements.expenseForm.reset();
    await loadExpenses();
  } catch (error) {
    setMessage(error.message, true);
  }
});

if (state.token) {
  elements.loginSection.classList.add("is-authenticated");
  loadExpenses().catch(() => { sessionStorage.removeItem("spendwiseToken"); state.token = null; });
}
