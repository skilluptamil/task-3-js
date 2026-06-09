//--Employee Salary Calculator Scenario

let basicSalary = 25000;

let hra = basicSalary * 0.20;
let bonus = basicSalary * 0.10;

let totalSalary = basicSalary + hra + bonus;
let tax = totalSalary * 0.05;

let finalSalary = totalSalary - tax;

console.log("Basic Salary :", basicSalary);
console.log("HRA :", hra);
console.log("Bonus :", bonus);
console.log("Tax :", tax);
console.log("Final Salary :", finalSalary);






