let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = -1;

const form = document.getElementById("expenseForm");
const table = document.getElementById("expenseTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const payment = document.getElementById("payment").value;

    if (!title || !amount || !category || !date || !payment) {
        alert("All fields are required!");
        return;
    }

    if (amount <= 0) {
        alert("Amount must be greater than 0");
        return;
    }

    const expense = {
        title,
        amount,
        category,
        date,
        payment
    };

    if (editIndex === -1) {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
        editIndex = -1;
    }

    saveData();
    displayExpenses();
    updateSummary();

    form.reset();
});

function displayExpenses() {

    table.innerHTML = "";

    expenses.forEach((expense, index) => {

        table.innerHTML += `
        <tr>

            <td>${expense.title}</td>
            <td>${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>${expense.payment}</td>

            <td>

                <button class="editBtn" onclick="editExpense(${index})">
                Edit
                </button>

                <button class="deleteBtn" onclick="deleteExpense(${index})">
                Delete
                </button>

            </td>

        </tr>
        `;

    });

}

function editExpense(index) {

    const expense = expenses[index];

    document.getElementById("title").value = expense.title;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("category").value = expense.category;
    document.getElementById("date").value = expense.date;
    document.getElementById("payment").value = expense.payment;

    editIndex = index;

    document.querySelector('button[type="submit"]').innerText = "Update Expense";

}

function deleteExpense(index) {

    if (confirm("Delete this expense?")) {

        expenses.splice(index, 1);

        saveData();

        displayExpenses();

        updateSummary();

    }

}

document.getElementById("resetBtn").addEventListener("click", function () {

    form.reset();

    editIndex = -1;

    document.querySelector('button[type="submit"]').innerText = "Add Expense";

});

document.getElementById("clearBtn").addEventListener("click", function () {

    if (confirm("Clear all expenses?")) {

        expenses = [];

        saveData();

        displayExpenses();

        updateSummary();

    }

});

function saveData() {

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

function updateSummary() {

    document.getElementById("totalTransaction").innerText = expenses.length;

    if (expenses.length === 0) {

        document.getElementById("totalExpense").innerText = 0;
        document.getElementById("highestExpense").innerText = 0;
        document.getElementById("lowestExpense").innerText = 0;
        document.getElementById("averageExpense").innerText = 0;

        return;

    }

    let amounts = expenses.map(e => e.amount);

    let total = amounts.reduce((a, b) => a + b, 0);

    let highest = Math.max(...amounts);

    let lowest = Math.min(...amounts);

    let average = (total / expenses.length).toFixed(2);

    document.getElementById("totalExpense").innerText = total;
    document.getElementById("highestExpense").innerText = highest;
    document.getElementById("lowestExpense").innerText = lowest;
    document.getElementById("averageExpense").innerText = average;

}

displayExpenses();

updateSummary();