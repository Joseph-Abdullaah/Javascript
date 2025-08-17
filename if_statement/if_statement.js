// if statement : is a control statement that is used to execute a block of code if a condition is true

// let age = 20;
// if(age > 18){
//     console.log("your are teenager")
// }
// else{
//     console.log("your are young")
// }


// let isStudent = false;
// if(isStudent){
//     console.log("you are a student");
// }
// else{
//     console.log("you are not a student");
// }

let mytext = document.getElementById("age");
const mybutton = document.getElementById("mysubmit")
const resultElement = document.getElementById("resultElement");

mybutton.onclick = function(){
    let age = mytext.value;
    age = Number(age);
    
    if (age < 15){
        resultElement.textContent = "you are young, you can not inter this site"
    }
    else if(age < 50){
        resultElement.textContent = "you are teenager, you can inter this site"
    }
    else if(age >= 50){
        resultElement.textContent = "you are old, prepare your grave "
    }

    console.log(age)
}
