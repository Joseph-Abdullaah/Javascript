// eventListeners = Listen for specific even to create interactive webpages
//                  events: click, mouseover, mouseout
//                          
//                  .addEventListener(event, callback);

const box1 = document.getElementById("myBox");
const box2 = document.getElementById("mybox");
const button = document.getElementById("myButton");


// event is an object that is automatically passed to the callback function
// and its provided us and also its optional


box1.addEventListener("click", (event) => {
    console.log(event)
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "OUCH 🤕"
});

box1.addEventListener("mouseover", event => {
   event.target.style.backgroundColor = "yellow";
    event.target.textContent = "Don't do it! 😲"
})

box1.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "lightGreen";
    event.target.textContent = "Click me 😂"
})


// the button 

button.addEventListener("click", (event) => {
    console.log(event)
    box2.style.backgroundColor = "tomato";
    box2.textContent = "OUCH 🤕"
});

button.addEventListener("mouseover", event => {
   box2.style.backgroundColor = "yellow";
    box2.textContent = "Don't do it! 😲"
})

button.addEventListener("mouseout", event => {
    box2.style.backgroundColor = "lightGreen";
    box2.textContent = "Click me 😂"
})


