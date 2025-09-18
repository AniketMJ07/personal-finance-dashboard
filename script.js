const transactionForm = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const darkModeToggle = document.getElementById("darkModeToggle");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// Toggle dark mode
const darkModeCheckbox = document.getElementById("darkModeToggle");

darkModeCheckbox.addEventListener("change", () => {
    document.body.classList.toggle("dark", darkModeCheckbox.checked);
});


// Render transactions
function renderTransactions() {
    transactionList.innerHTML = "";
    let income = 0;
    let expense = 0;

    const expenseCategories = {};

    transactions.forEach((t, index) => {
        // Render transaction item
        const li = document.createElement("li");
        li.innerHTML = `
  <div class="left">
    <span>${t.category} (${t.type})</span>
    <small>${t.date} ${t.time}</small>
  </div>
  <div class="right">
    <span>₹${t.amount}</span>
    <button onclick="deleteTransaction(${index})">Delete</button>
  </div>
`;
        transactionList.appendChild(li);


        // Calculate totals
        if (t.type === "income") income += t.amount;
        else {
            expense += t.amount;
            // Track category totals for chart
            if (expenseCategories[t.category]) expenseCategories[t.category] += t.amount;
            else expenseCategories[t.category] = t.amount;
        }
    });

    // Update balance display
    incomeEl.textContent = `₹${income}`;
    expenseEl.textContent = `₹${expense}`;
    balanceEl.textContent = `₹${income - expense}`;

    // Update chart
    expenseChart.data.labels = Object.keys(expenseCategories);
    expenseChart.data.datasets[0].data = Object.values(expenseCategories);
    expenseChart.update();
}


// Add transaction
transactionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const amount = parseFloat(document.getElementById("amount").value);

    const now = new Date();
    const date = now.toLocaleDateString(); // e.g., "18/09/2025"
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // e.g., "06:45 PM"

    transactions.push({ type, category, amount, date, time });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    renderTransactions();
    transactionForm.reset();
});


// Delete transaction
function deleteTransaction(index) {
    transactions.splice(index, 1);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    renderTransactions();
}

// Initial render
renderTransactions();


const ctx = document.getElementById("expenseChart").getContext("2d");
let expenseChart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: [],
        datasets: [{
            label: 'Expenses',
            data: [],
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#f43f5e'],
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            }
        }
    }
});
