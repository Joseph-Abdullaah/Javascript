// spread operator = ... allows an iterable such as 
//                   an array or string to be expanded into 
//                   separate elements 
//                   (unpack the elements)


let numbers = [1, 2, 3, 4, 5];
let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);


console.log(maximum);
console.log(minimum);

let username = "joseph";
let letters = [...username];
console.log(letters)

letters = [...username].join("-");
console.log(letters)


let fruits = ["apple", "banana", "orange"];
let vegetables = ["tomato", "potato", "carrot"];

let food = [...fruits, ...vegetables, "milk"];
console.log(food)
