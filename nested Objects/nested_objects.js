// Nested Objects = are object inside of another object
//                  allow you represent more complex date structure

//                  person = {Address{}, ContactInfo{}}

const person = {
    firstName : "Ali",
    lastName : "Omar",
    isStudent : true,
    hobbies : ["football", "swimming", "running"],
    address : {
        street : "124 conch st.",
        city : "London",
        country : "USA"
    }

}

console.log(person.firstName);
console.log(person.lastName);
console.log(person.isStudent);
console.log(person.hobbies[1]);
console.log(person.address.street)

for(const property in person.address){
    console.log(person.address[property])
}

console.log("###########")

// COMPLEX NESTED OBJECTS

class Person {

    constructor(name, age, ...address){
        this.name = name
        this.age = age
        this.address = new Address(...address)
    }
}

class Address{

    constructor(street, city, country){
        this.street = street
        this.city = city
        this.county = country
    }
}

const person1 = new Person("Ali", 15, "124 conch st.", 
                                       "London", 
                                       "USA" )
console.log(person1.name);
console.log(person1.age);
console.log(person1.address)


