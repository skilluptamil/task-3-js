let employees = [
  { id: 1, name: "Rahul", salary: 25000 },
  { id: 2, name: "Kiran", salary: 30000 },
  { id: 3, name: "Navi", salary: 40000 }
];

// Print all employees
console.log("All Employees:");
for (let i = 0; i < employees.length; i++) {
  console.log(employees[i]);
}

// Initialize values
let highest = employees[0];
let lowest = employees[0];
let totalSalary = 0;

// Loop for calculations
for (let i = 0; i < employees.length; i++) {
  let emp = employees[i];

  totalSalary += emp.salary;

  if (emp.salary > highest.salary) {
    highest = emp;
  }

  if (emp.salary < lowest.salary) {
    lowest = emp;
  }
}

console.log("\nHighest Salary Employee:", highest);
console.log("Lowest Salary Employee:", lowest);
console.log("Total Employees:", employees.length);
console.log("Total Salary Expenditure:", totalSalary);