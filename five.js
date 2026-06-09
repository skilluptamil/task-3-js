let purchase = 6000; 

let discount = 0;

if (purchase >= 10000) {
    discount = purchase * 0.20;
} else if (purchase >= 5000) {
    discount = purchase * 0.10;
} else if (purchase >= 2000) {
    discount = purchase * 0.05;
}

let finalAmount = purchase - discount;

console.log("Original Amount:", purchase);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);