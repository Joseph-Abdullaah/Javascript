// specific random number formula = 
// Math.floor(Math.random() * (max - min + 1)) + min




// let x = 10;
// let y = 20;

// console.log(Math.floor(Math.random() * 10))
// console.log(Math.floor(Math.random() * 10) + 1)

// console.log(Math.floor(Math.random() * (y - x + 1)) + x);
// console.log(Math.floor(Math.random() * (10 - 1 + 1) + 1))

// random number generator

const mybutton = document.getElementById("mybutton");
const mylabel = document.getElementById("mylabel");
const min = 1;
const max = 6;

let randomNumber;

mybutton.onclick = function(){
    randomNumber = Math.floor(Math.random()* (max - min + 1) + min);
    mylabel.textContent = randomNumber;
}