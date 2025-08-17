// type conversion io javascript : type conversion is the process of converting the value from one datetype to another datetype.

// 1. String to Number
// 2. Number to String
// 3. String to Boolean
// 4. Boolean to String
// 5. Number to Boolean
// 6. Boolean to Number

// 1. string to number
let age = window.prompt("enter you age");
age = Number(age);
console.log(age, typeof age);
document.getElementById("h2").textContent = age;

x = "215";
x = Number(x);
console.log(x, typeof x);


// 2. Number to string

let a = 2;
let y = 0;
let z = "";
let b = false;

a = String(a);            // Number to string
console.log(a, typeof a);

y = Boolean(y);           // Number to Boolean
console.log(y, typeof y);

z = Boolean(z);           // String to Boolean
console.log(z, typeof z);

b = String(b);            // Boolean to String
console.log(b, typeof b);




