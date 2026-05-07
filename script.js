const balance = document.getElementById('balance');

const income = document.getElementById('income');

const expense = document.getElementById('expense');

const list = document.getElementById('list');

const form = document.getElementById('transaction-form');

const text = document.getElementById('text');

const amount = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];



// ADD TRANSACTION
function addTransaction(e){

    e.preventDefault();

    const transaction = {

        id: Date.now(),

        text: text.value,

        amount: +amount.value
    };

    transactions.push(transaction);

    updateLocalStorage();

    updateUI();

    text.value = '';

    amount.value = '';
}



// UPDATE UI
function updateUI(){

    list.innerHTML = '';

    let total = 0;

    let incomeTotal = 0;

    let expenseTotal = 0;

    transactions.forEach(transaction => {

        const li = document.createElement('li');

        li.className = `list-group-item transaction-item ${transaction.amount > 0 ? 'plus' : 'minus'}`;

        li.innerHTML = `

            <div>
                <strong>${transaction.text}</strong><br>
                ₹${transaction.amount}
            </div>

            <button 
                class="delete-btn"
                onclick="removeTransaction(${transaction.id})"
            >
                X
            </button>
        `;

        list.appendChild(li);

        total += transaction.amount;

        if(transaction.amount > 0){

            incomeTotal += transaction.amount;

        }else{

            expenseTotal += transaction.amount;
        }

    });

    balance.innerText = `₹${total}`;

    income.innerText = `₹${incomeTotal}`;

    expense.innerText = `₹${Math.abs(expenseTotal)}`;
}



// REMOVE TRANSACTION
function removeTransaction(id){

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    updateLocalStorage();

    updateUI();
}



// LOCAL STORAGE
function updateLocalStorage(){

    localStorage.setItem(
        'transactions',
        JSON.stringify(transactions)
    );
}



// EVENT LISTENER
form.addEventListener('submit', addTransaction);



// INITIAL UI
updateUI();