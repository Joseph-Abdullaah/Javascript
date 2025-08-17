// constant variable : is a variable that can't be changed
// const : is a keyword that is used to declare a constant variable 

const PI = 3.14;
document.getElementById("submit").onclick = function(){

    let radius = document.getElementById("radius").value
    radius = Number(radius);
    let area = PI * radius ** 2;
    document.getElementById("h3").textContent = `the area of a circle is ${area}`;
}

console.log(typeof radius);