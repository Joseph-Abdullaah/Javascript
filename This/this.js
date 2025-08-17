// This = is the use of (this keyword) in the context of object
//        person.name = this.name

// this, doest work in arrow function 


const person1 = {
    name: "Ali",
    age: 50,
    sayHello: function() {
        console.log(`hi, my name is ${this.name} i am ${this.age} year old`)}
}

person1.sayHello()

console.log(this) // show all the methods of windows in 
                  // which is the document 