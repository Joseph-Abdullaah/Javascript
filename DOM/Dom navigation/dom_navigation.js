// Dom navigation = the process of navigation through the structure
//                  of an html document using javascript

// firstElementChild
// lastElementChild
// nextElementSibling
// previousElementSibling
// parentElement
// children


// --------------- firstElementChild ---------------

const element = document.getElementById("fruits");
const firstChild = element.firstElementChild;

firstChild.style.backgroundColor = "yellow"

// ----------------------------------------------

const ulElements = document.querySelectorAll("ul");
const firstChild2 = ulElements[1].firstElementChild;

firstChild2.style.backgroundColor = "red"

ulElements.forEach((elements) => {
    elements.firstElementChild.style.backgroundColor = "green"
})



// -------------- lastElementChild ---------------

const element2 = document.getElementById("fruits");
const lastChild = element2.lastElementChild;

lastChild.style.backgroundColor = "yellow"


ulElements.forEach(elements => {
    const lastChild = elements.lastElementChild
    lastChild.style.backgroundColor = "red" 
})


// --------------- nextElementSibling ---------------

const element3 = document.getElementById("apple");
const nextSibling = element3.nextElementSibling;

nextSibling.style.backgroundColor = "yellow"

const element4 = document.getElementById("carrots");
const nextSibling2 = element4.nextElementSibling;

nextSibling2.style.backgroundColor = "blue"

const nextSiblingUl = element2.nextElementSibling;
nextSiblingUl.style.backgroundColor = "pink"



// -------------- previousElementSibling ---------------

const element5 = document.getElementById("orange");
const previousSibling = element5.previousElementSibling;

previousSibling.style.fontSize = "30px"



// --------------- parentElement ---------------
// you can access the parent by one of his children 
const parentElement = document.getElementById("apple");
parentElement.parentElement.style.backgroundColor = "purple"



// --------------- children ---------------
const element6 = document.getElementById("desserts");
const children = element6.children;

console.log(children); // returns html collection 
// html collection does not have forEach method

for (let child of children){
    child.style.fontSize = "40px"
}

Array.from(children).forEach((child) => {
    child.style.color = "yellow"
    
})