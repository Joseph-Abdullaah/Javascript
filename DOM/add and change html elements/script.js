// -------------- 1- Creating an element --------------

const newH1 = document.createElement("h1");
const newH2 = document.createElement("h2")
const newH3 = document.createElement("h3");
const newH4 = document.createElement("h4");



// -------------- 2- Adding attributes/properties --------------

newH1.textContent = "hello world 1";
newH1.id = "myH1"

newH1.style.color = "tomato";
newH1.style.textAlign = "center";



newH3.textContent = "hello world 3"
newH3.style.color = "blue"
newH3.style.textAlign = "center"


newH4.textContent = "hello world 4"
newH4.style.color = "yellow"
newH4.style.textAlign = "center"



newH2.textContent = "hello world 2"
newH2.style.textAlign = "center"
newH2.style.color = "purple"


// -------------- 3- Adding the element to the DOM --------------


// append method add element to the end of the body
document.body.append(newH1);
document.body.append(newH4);

// prepend method add element to the start of the body 
document.body.prepend(newH1);
document.body.prepend(newH3);
// document.body.prepend(newH2);

// adding h1 element in to the box 1
// document.getElementById("box1").append(newH1);
// document.getElementById("box1").prepend(newH1);

document.getElementById("box1").prepend(newH2);


// adding h1 between boxes 

const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");

// insertBefore(the_inserting_element, element_to_insert_before)
document.body.insertBefore(newH1, box2);

// using querySelectorAll()

const boxes = document.querySelectorAll(".box");
document.body.insertBefore(newH3, boxes[2])





// -------------- 4- Removing an HTML Element --------------

// removing element in the body of the document
document.body.removeChild(newH4);



// Removing Html element in the box1

document.getElementById("box1").removeChild(newH2);