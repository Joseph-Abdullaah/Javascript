// Data types in JavaScript

let x = "hello world"; // 1. String

// typeof is a keyword that returns the data type of the variable
console.log(x);
console.log(typeof x)

let y = 10;            // 2. Number
let z = 10.5;
console.log(y)
console.log(typeof y);
console.log(z);
console.log(typeof z);


let a = true;           // 3. Boolean
let b = false;

console.log(a);
console.log(typeof a);

console.log(b);
console.log(typeof b);


let c = undefined;     // 4. Undefined

console.log(c);
console.log(typeof c);

let d = null;          // 5. Null

console.log(d);
console.log(typeof d);

let name = "Joseph";
let aga = 20;
let work = "student";


document.getElementById('p1').textContent = `My name is ${name}`;
document.getElementById('p2').textContent = `I am ${aga} years old`;
document.getElementById('p3').textContent = `I am ${work}`; 