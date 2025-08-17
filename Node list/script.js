// Node list = static collection of html elements by (id, class, element)
//             can be created by querySelectorAll or getElementsByClassName
//             similar to an array, but no (map, filter, reduce) they have forEach method 
//             Node list wont update to automatically reflect changes 

let buttons = document.querySelectorAll(".mybtn");

buttons.forEach(button => {
    button.style.backgroundColor = "red"
    button.style.color = "white" 
    button.textContent += " 😀"

    button.addEventListener("click", event => {
        event.target.style.backgroundColor = "tomato"
    })
})
c


// Mouseover, Mouseout

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.style.backgroundColor = "lightblue"
    });
} )


buttons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.style.backgroundColor = "red"
    })
})
