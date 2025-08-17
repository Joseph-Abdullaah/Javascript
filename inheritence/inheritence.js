// inheritance = allow new class to inherit properties and methods
//               from an existing class (parent---> child)
//               helps with code reusability

class Animal{
    // you can't inherit class property declared by static keyword
    alive = true;

    eat(){
        console.log(`this ${this.name} is eating`)
    }

    sleep(){
        console.log(`this ${this.name} is sleeping`)
    }
}

console.log(Animal.alive)
class Rabbit extends Animal {
    name = "Rabbit";
    run(){
        console.log(`this ${this.name} is running`)
    }
}

class Fish extends Animal{
    name = "fish"
    swim(){
        console.log(`this ${this.name} is swimming`)
    }
}


class Hawk extends Animal{
    name = "Hawk"

    fly(){
        console.log(`this ${this.name} is flying`)
    }

}




const rabbit = new Rabbit();
console.log(rabbit.alive)
rabbit.eat();
rabbit.sleep();
rabbit.run();

console.log("#####")

const fish = new Fish();
console.log(fish.alive)
fish.eat();
fish.sleep();
fish.swim();

console.log("#####")

const hawk = new Hawk();
console.log(hawk.alive);
hawk.eat();
hawk.sleep();
hawk.fly();


