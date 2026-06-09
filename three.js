// Login Authentication System

let username = "admin";
let password = "12345";

let enteredUsername = "admin"; // User input
let enteredPassword = "12345"; // User input

if (enteredUsername === username) {
    if (enteredPassword === password) {
        console.log("Login Success");
    } else {
        console.log("Invalid Password");
    }
} else {
    console.log("Invalid Username");
}