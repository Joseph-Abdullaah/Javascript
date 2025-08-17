// keyboard keys
// eventListeners = Listen for specific even to create interactive webpages
//                  events: keyup, keydown
//                          
//                  .addEventListener(event, callback);

// keyup = when a key is released
// keydown = when a key is pressed

document.addEventListener("keydown" ,event => {
    console.log(event)     // event only shows keyboard event object
    console.log(`key down = ${event.key}`) // but with even.key show the key that is pressed
})                        


document.addEventListener("keyup" ,event => {
    console.log(event)     // event only shows keyboard event object
    console.log(`key up = ${event.key}`) // but with even.key show the key that is pressed
})                        


const box = document.getElementById("box");
document.addEventListener("keydown", event => {
    box.textContent = "😲"
    box.style.backgroundColor = "tomato"
})

document.addEventListener("keyup", event =>{
    box.textContent = "😀"
    box.style.backgroundColor = "lightBlue"
})


// moving element using arrow keys 

const moveAmount = 20;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {
    if(event.key.startsWith("Arrow")){

        switch(event.key){

            case "ArrowUp":
                y -= moveAmount
                break
            
            case "ArrowDown":
                y += moveAmount
                break
            
            case "ArrowLeft":
                x -= moveAmount
                break
            
            case "ArrowRight":
                x += moveAmount
                break
        }
    
        box.style.top = `${y}px`
        box.style.left = `${x}px`

    }
})