// ClassList: Element property in javascript used to interact
//            with an element's list of classes (CSS classes)
//            allows you to make reuseable classes for many elements
//            across your webpage 

// methods:
// add()    = adds a class to the element
// remove() = removes a class from the element
// toggle(remove if present, adds if not) = toggles a class on and off
// replace(old class, new class) = replaces one class with another
// contains() = checks if the element has a class

const mybutton = document.getElementById("mybtn");
mybutton.addEventListener("mouseover", (e) => e.target.classList.add("enabled"));

mybutton.addEventListener("mouseleave", (e) => e.target.classList.remove("enabled"));

mybutton.addEventListener("click", e => e.target.classList.toggle("toggle"));

mybutton.addEventListener("keydown", e => e.target.classList.replace("toggle", "disabled"));

mybutton.addEventListener("click", () => {
    console.log(mybutton.classList.contains("toggle"));
});