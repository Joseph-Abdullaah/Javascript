// elements selectors = are methods used to target and manipulate and html elements
//                      they allow you to select one or multiple html element
//                      from the DOM (Document Object Model)

// 1.document.getElementById()         // element or Null     
// 2.document.getElementsByClassName() // HTML collection 
// 3.document.getElementsByTagName()   // HTML collection
// 4.document.querySelector()          // first Element or Null 
// 5.document.querySelectorAll()       // NodeList

// 1. document.getElementById()

const myHeading = document.getElementById("my-heading");
myHeading.style.color = "red"
myHeading.style.textAlign = "center"
myHeading.style.textDecoration = "underline"
myHeading.style.fontSize = "80px"

// if there is not element with id "my-heading" it return null
console.log(myHeading); // it returns the html element


// 2. document.getElementsByClassName()

const fruits = document.getElementsByClassName("fruits");
console.log(fruits)
console.log(fruits[0])

fruits[0].style.backgroundColor = "yellow"
fruits[1].style.backgroundColor = "green"
fruits[2].style.backgroundColor = "red"

// html collection dest't have forEach() method to iterate 
// iterating over html collection using for loop

for(let fruit of fruits){
    fruit.style.fontSize = "30px";
}

// array.from() method to convert html collection to array
// then use forEach() method
Array.from(fruits).forEach((fruit) => {
    fruit.style.color = "blue"
})



// 3. document.getElementsByTagName()

const H4elements = document.getElementsByTagName("h4");
console.log(H4elements);

H4elements[0].style.backgroundColor = "blue"
H4elements[1].style.backgroundColor = "yellow"

// you can select then all by iterating over them 
for(let h4element of H4elements){
    h4element.style.fontSize = "30px";
}

Array.from(H4elements).forEach((h4element) => {
    h4element.style.fontStyle = "italic"
})




const liElements = document.getElementsByTagName("li");

for(let liElement of liElements){
    liElement.style.backgroundColor = "lightGreen"
}

Array.from(liElements).forEach((liElement) => {
    liElement.style.fontSize = "20px"
})



// 4. document.querySelector() = selects the first match of an element

const element = document.querySelector(".fruits");
element.style.fontSize = "70px"


const element2 = document.querySelector("h4");
element2.style.textDecoration = "underline";

console.log(element2)



// 5. document.querySelectorAll()

const elements = document.querySelectorAll(".foods");
console.log(elements); // returns 

// element[0].style.color = "blue"


for(let element of elements){
    element.style.fontSize = "30px";
}

// has a build it forEach() method
elements.forEach((element) => {
    element.style.color = "red"
})

