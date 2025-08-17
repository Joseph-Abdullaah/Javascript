// constructor function = special method for defining the
//                        properties and method of objects

// pay attention to the first character in constructor 
// it must be capital letter

function Gadget(name, operating_system, ram){
    this.name = name
    this.operating_system = operating_system
    this.ram = ram
    this.use = function (){console.log(`i use ${this.name} device`)}

}


const computer = new Gadget("hp", "Windows 10", 8)
const mobile = new Gadget("Samsung", "Android", 6)

console.log(computer.name);
console.log(computer.operating_system);
console.log(computer.ram)
computer.use()

console.log(mobile.name);
console.log(mobile.operating_system);
console.log(mobile.ram);
mobile.use()