// object = is a collection of related properties and/or method
//          can represent real world object (people, product and places)
//          object = {key: value,
//                    function()}

// properties is like variables in objects 
// method is like functions 




const person1 = {
    firstName: "Joseph",
    lastName: "abdullah",
    age: 20,
    isEmployed: false,
    sayHello: () => {console.log(`hi i am ${person1.firstName}`)}
}

const person2 = {
    firstName: "Saed",
    lastName: "abdullah",
    age: 18,
    isEmployed: false
}

//accessing properties 

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);

//accessing function in object 
person1.sayHello()


console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);
