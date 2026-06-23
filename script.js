//Task 1: Employee Information System

alert("**** Employee Bonus Check ****")
console.log("**** Employee Bonus Check ****")

let empName = prompt("Enter your name:")
let empAge = prompt("Enter your age:")
let empDepartment = prompt("Enter your department:")
let empSalary = Number(prompt("Enter your salary:"))


let employeeDetails = {
    employeeName: empName,
    employeeAge : empAge,
    employeeDepartment: empDepartment,
    employeeSalary: empSalary
}


if (employeeDetails.employeeSalary > 30000){
    console.log("Eligible for Bonus")
}
else{
    console.log("Not Eligible")
}



//Task 2: Supermarket Billing

alert("**** Supermarket Billing ****")
console.log("**** Supermarket Billing ****")


var proName = prompt("Enter Product Name:")
var proPrice = Number(prompt("Enter Product Price ₹:"))
var proQuantity = Number(prompt("Enter Product Quantity:"))

let totalBill = proPrice * proQuantity



if(totalBill > 5000){
    console.log(`Total Bill Amount: ₹${totalBill}`);
    console.log("Congratulations! You are eligible for a 10% discount.");
    let discountAmount = ((totalBill * 10 ) / 100)
    let finalBill = totalBill -discountAmount
    console.log(`Discount Amount: ₹${discountAmount}`);
    console.log(`Final Payable Amount: ₹${finalBill}`);

}
else{
    console.log(`Total Bill Amount: ₹${totalBill}`);
}


//Task 3: Student Result Portal

alert("**** Student Result Portal ****")
console.log("**** Student Result Portal ****")

let studentName = prompt("Enter your name:")
let studentMark = Number(prompt("Enter your mark (out of 100):"))

if (studentMark >= 90 && studentMark <= 100){
    console.log(`Congratulations, ${studentName}! You have achieved Grade A.`)
}
else if (studentMark >= 75){
    console.log(`Congratulations, ${studentName}! You have achieved Grade B.`)
}
else if (studentMark >= 50){
    console.log(`Congratulations, ${studentName}! You have achieved Grade C.`)
}
else {
    console.log(`${studentName}, You have failed. Better luck next time.`)
}


//Task 4: Bank ATM Eligibility

alert("**** Bank ATM Eligibility ****")
console.log("**** Bank ATM Eligibility ****")

let userName = prompt("Enter your name:")
let balanceAmount = Number(prompt("Enter your Bank Balance Amount ₹:"))
let withdrawalAmount = Number(prompt("Enter Withdrawal Amount ₹:"))

if (balanceAmount >= withdrawalAmount){
    console.log("Transaction Successful")
}
else{
    console.log('Insufficient Balance')
}



//Task 5: Login Validation

alert("**** Login Validation ****")
console.log("**** Login Validation ****")

let username1 = "admin";
let password1 = "12345";


let getUsername = prompt("Enter Username:")
let getPassword = prompt("Enter Password:")

if(username1 === getUsername && password1 === getPassword){
    console.log("Login Successful")
}
else{
    console.log("Invalid Username or Password")
}


//Task 6: Online Food Order

alert("**** Online Food Order ****")
console.log("**** Online Food Order ****")

let foodItems = ["Biryani","Dosa","Idli","Pizza","Burger","Fried Rice","Parotta","Ice Cream"];

console.log(`First Item : ${foodItems[0]}`)
console.log(`Last Item: ${foodItems[foodItems.length - 1]}`)
console.log(`Total Number of Items: ${foodItems.length}`)


console.log("Food Items:")
for (let item of foodItems){
    console.log(item)
}

//Task 7: Company Employee Directory

alert("**** Company Employee Directory ****")
console.log("**** Company Employee Directory ****")

let companyEmpDetails = {
    name : "Soundarraj VP",
    age : 23,
    department:"Developer",
    salary: 30000,
    experience: 2
}

for (let detail in companyEmpDetails){
    console.log(`${detail} : ${companyEmpDetails[detail]}` )
}

//Task 8: Traffic Signal System

alert("**** Traffic Signal System ****")
console.log("**** Traffic Signal System ****")


let getColorName = prompt("Enter traffic signal light color:")

switch(getColorName){
    case getColorName = "Red": console.log("Stop"); break;
    case getColorName = "Yellow": console.log("Ready"); break;
    case getColorName = "Green": console.log("Go"); break;
    default: console.log("Invalid Signal")
}



//Task 9: Age Category Checker

alert("**** Age Category Checker ****")
console.log("**** Age Category Checker ****")

let getAge = prompt("Enter your age:")


if (getAge >= 0 && getAge <= 12) {
    console.log(`You are ${getAge} years old and belong to the Child age group.`);
}
else if (getAge <= 19) {
    console.log(`You are ${getAge} years old and belong to the Teenager age group.`);
}
else if (getAge <= 59) {
    console.log(`You are ${getAge} years old and belong to the Adult age group.`);
}
else {
    console.log(`You are ${getAge} years old and belong to the Senior Citizen age group.`);
}


//Task 10: Employee Attendance

alert("**** Employee Attendance ****")
console.log("**** Employee Attendance ****")


let getEmpName = prompt("Enter your name:")
let isPresent = prompt("Enter Attendance (Present/Absent):")


if (isPresent === "Present"){
    console.log(`Welcome ${getEmpName}`)
    console.log(`Attendance : ${isPresent}`)
}
else{
    console.log(`Attendance : ${isPresent}`)
}