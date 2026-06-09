// ATM Withdrawal Machine

let balance = 5000;
let withdrawAmount = 2000; // User-entered amount

if (withdrawAmount > balance) {
    console.log("Insufficient Balance");
} else {
    
    balance = balance - withdrawAmount;
    console.log("Withdrawal Success");
    console.log("Remaining Balance:", balance); 

    }
    

