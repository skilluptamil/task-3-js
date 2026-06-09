let helmet = "No";    
let license = "No";  

let fine = 0;

if (helmet === "No" && license === "No") {
    fine = 3000;
} else if (helmet === "No") {
    fine = 1000;
} else if (license === "No") {
    fine = 2000;
}

console.log("Traffic Fine: ₹" + fine);