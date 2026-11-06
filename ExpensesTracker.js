const expenseForm = document.getElementById("expenseForm");
const expenses = document.getElementById("Expenses");
const Amount = document.getElementById("Amount");
const categories = document.getElementById("Categories");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");


let total = 0;

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const expenseName = String(expenses.value);
    const amounts = Number(Amount.value);
    const category = categories.value;

    if (expenseName.trim() === "" || Amount.value === "" || amounts <= 0) {
        alert("Invalid input");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${expenseName}     Rs. ${amounts}     ${category}     `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = '❌';

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);

    deleteBtn.addEventListener("click", function() {
    let answer = confirm("Are you sure you want to delete this expense?");

    if (answer){
    total -= amounts;
    totalAmount.textContent = total;
    li.remove();
    }
});

    total += amounts;
    totalAmount.textContent = total;

    expenses.value = "";
    Amount.value = "";
});

