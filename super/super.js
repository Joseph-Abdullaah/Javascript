// super = keyword used in classed to call the constructor or
//         the properties and method of a parent (superclass)
//         this = this object 
//         super = the parent 

class Animal{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    move(speed){
        console.log(`this ${this.name} moves at speed ${speed} mph`)
    }
}

class Rabbit extends Animal{

    constructor(name, age, runSpeed){

        super(name, age);
        
        this.runSpeed = runSpeed
    }
    run(){
        console.log(`this ${this.name} can run`);
        super.move(this.runSpeed);
    }
}

class Fish extends Animal{

    constructor(name, age, swimSpeed){

        super(name, age);
        
        this.swimSpeed = swimSpeed
    }
    swim(){
        console.log(`this ${this.name} can swim`);
        super.move(this.swimSpeed);
    }
}


class Hawk extends Animal{
    constructor(name, age, flySpeed){

        super(name, age);
        
        this.flySpeed = flySpeed
    }

    fly(){
        console.log(`this ${this.name} can fly`);
        super.move(this.flySpeed);
    }
}


const rabbit = new Rabbit("rabbit", 5, 25);
console.log(rabbit.name);
console.log(rabbit.age);
console.log(rabbit.runSpeed);
rabbit.run();

console.log("#####");

const fish = new Fish("fish", 2, 22);
console.log(fish.name);
console.log(fish.age);
console.log(fish.swimSpeed);
fish.swim();

console.log("#####");


const hawk = new Hawk("hawk", 2, 28);
console.log(hawk.name);
console.log(hawk.age);
console.log(hawk.flySpeed);
hawk.fly();