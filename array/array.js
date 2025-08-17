// Array = a variable like structure that can hold
//         more than one value is like list in python 

let fruits = ["apple", "banana", "orange"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

fruits[0] = "mango";
console.log(fruits);

console.log(fruits.length); // gives the length of the array
console.log(fruits.push("coconuts"))     // add an element to the end of the array
console.log(fruits);

fruits.pop()                // remove the last element from the array
console.log(fruits);

fruits.unshift("lemon")     // add an element to the start of the array
console.log(fruits);

fruits.shift()               // remove the first element from the array
console.log(fruits);

console.log(fruits.indexOf("banana")) // gives the index of the element

// accessing the elements of the array using for loop
for (let i = 0; i < fruits.length; i++){
    console.log(fruits[i]);
}




for (let i = fruits.length - 1; i >= 0; i--){
    console.log(fruits[i])
}



for (let fruit of fruits){
    console.log(fruit);
}


fruits.sort();          // sorts the elements of the array in alphabetical order
console.log(fruits);


fruits.sort().reverse(); // sorts the elements of the array in reverse alphabetical order   
console.log(fruits);