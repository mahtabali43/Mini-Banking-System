let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function createAccount() {
    const nameInput = document.getElementById("nameInput");
    const name = nameInput.value.trim();
    if (!name) {
        alert("Enter a valid name");
        return;
    }

    const newAccount = {
        id: Date.now(),
        name,
        balance: 0
    };

    accounts.push(newAccount);
    saveData();
    loadAccounts();
    alert("Account created successfully!");
    nameInput.value = "";
}

function loadAccounts() {
    const accountSelect = document.getElementById("accountSelect");
    accountSelect.innerHTML = "";

    if (accounts.length === 0) {
        const option = document.createElement("option");
        option.textContent = "No accounts yet";
        option.disabled = true;
        option.selected = true;
        accountSelect.appendChild(option);
        document.getElementById("balanceText").innerText = "Balance: ₹0";
        document.getElementById("transactionList").innerHTML = "";
        return;
    }

    accounts.forEach(acc => {
        const option = document.createElement("option");
        option.value = acc.id;
        option.textContent = acc.name;
        accountSelect.appendChild(option);
    });

    updateBalance();
}

function deposit() {
    if (accounts.length === 0) {
        alert("Create an account first");
        return;
    }

    const id = Number(document.getElementById("accountSelect").value);
    const amountInput = document.getElementById("amountInput");
    const amount = Number(amountInput.value);

    if (!amount || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    const account = accounts.find(a => a.id === id);
    if (!account) {
        alert("Select a valid account");
        return;
    }

    account.balance += amount;

    addTransaction(id, amount, "Deposit");
    saveData();
    updateBalance();
    amountInput.value = "";
}

function withdraw() {
    if (accounts.length === 0) {
        alert("Create an account first");
        return;
    }

    const id = Number(document.getElementById("accountSelect").value);
    const amountInput = document.getElementById("amountInput");
    const amount = Number(amountInput.value);

    const account = accounts.find(a => a.id === id);
    if (!account) {
        alert("Select a valid account");
        return;
    }

    if (!amount || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    if (amount > account.balance) {
        alert("Insufficient balance");
        return;
    }

    account.balance -= amount;

    addTransaction(id, amount, "Withdraw");
    saveData();
    updateBalance();
    amountInput.value = "";
}

function addTransaction(accId, amount, type) {
    transactions.push({
        id: Date.now(),
        accountId: accId,
        type,
        amount,
        time: new Date().toLocaleString()
    });
}

function updateBalance() {
    const accountSelect = document.getElementById("accountSelect");
    const id = Number(accountSelect.value);
    const account = accounts.find(a => a.id === id);
    const balanceText = document.getElementById("balanceText");

    if (account) {
        balanceText.innerText = `Balance: ₹${account.balance}`;
        displayTransactions(id);
    } else {
        balanceText.innerText = "Balance: ₹0";
        document.getElementById("transactionList").innerHTML = "";
    }
}

function displayTransactions(accountId) {
    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions
        .filter(t => t.accountId === accountId)
        .sort((a, b) => b.id - a.id)
        .forEach(t => {
            const li = document.createElement("li");
            li.textContent = `${t.type}: ₹${t.amount} (${t.time})`;
            list.appendChild(li);
        });
}

function saveData() {
    localStorage.setItem("accounts", JSON.stringify(accounts));
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

window.onload = () => {
    document.getElementById("createAccountBtn").addEventListener("click", createAccount);
    document.getElementById("depositBtn").addEventListener("click", deposit);
    document.getElementById("withdrawBtn").addEventListener("click", withdraw);
    document.getElementById("accountSelect").addEventListener("change", updateBalance);
    loadAccounts();
};
