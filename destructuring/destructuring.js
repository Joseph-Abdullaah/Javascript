// destructuring = extract values from array and objects
//                 then assign them to a variable in a convenient way  
//                 [] = to perform array destructuring
//                 {} = to perform object destructuring
//                 5 examples 

//  --------------- Example 1 ---------------
// SWAP THE VALUE OF 2 VARIABLES 

let a = 1;
let b = 2;

[a, b] = [b, a]
console.log(a)
console.log(b)


// --------------- Example 2 ---------------
// SWAP 2 VALUE IN AN ARRAY

const color = ["red", "green", "yellow", "blue", "orange"];

[color[0], color[4]] = [color[4], color[0]];
console.log(color)


// --------------- Example 3 ---------------
// ASSIGN ARRAY ELEMENT TO VARIABLE

const colors = ["red", "green", "yellow", "blue", "orange"];

const [firstColor, secondColor, thirdColor, ...extraColors] = colors;
console.log(firstColor) // red
console.log(secondColor)
console.log(thirdColor) // green
console.log(extraColors)


// --------------- Example 4 ---------------
// EXTRACT VALUES FROM OBJECTS

const person1 = {
    firstName : "Muhammad",
    lastName : "abdullah",
    age : 20,
    job : "driver"

}



const { firstName, lastName, age, job } = person1;
console.log(firstName)
console.log(lastName)
console.log(age)
console.log(job)


// --------------- Example 5 ---------------
// DESTRUCTURE IN FUNCTION PARAMETER

const person2 = {
    firstName : "Ali",
    lastName : "Omar",
    age : 14,
    job : "Chef"

}

function display({firstName, lastName, age, job}){ // destructuring in function parameter
    console.log(firstName);
    console.log(lastName);
    console.log(age);
    console.log(job);
}


display(person2);