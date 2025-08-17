// Class = (ES6 feature) provided more structure and cleaner way to
//         work with objects compared to the traditional constructor function
//         


class Product {
    constructor(name, price){
        this.name = name
        this.price = price
    }
    
    // inside of a class you don't need to use function keyword

   displayProducts(){
        console.log(`Product: ${this.name}`);
        console.log(`Price: $${this.price.toFixed(2)}`); // toFixed(2) means 2 decimal places
   } 
   
   calculateTotal(saleTax){
        return this.price + (this.price * saleTax)
   }

}

// accessing it

const saleTax = 0.05

const product1 = new Product("t-shirt", 29.99)
product1.displayProducts()
const total1 = product1.calculateTotal(saleTax)
console.log(`The total price (with tax) is $${total1.toFixed(2)}`)

const product2 = new Product("trouser", 9.9)
product2.displayProducts()
const total2 = product2.calculateTotal(saleTax);
console.log(`the total price (with tax) is $${total2.toFixed(2)}`)

