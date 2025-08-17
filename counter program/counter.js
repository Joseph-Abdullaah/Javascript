// counter program 
// declaring the variables
const decrease = document.getElementById("decreasebtn");
const reset = document.getElementById("resetbtn");
const increase = document.getElementById("increasebtn");
const countlabel = document.getElementById("counlabel");

let count = 0;

// adding event listeners to the buttons
decrease.onclick = function(){
    count--;
    countlabel.textContent = count;

}

reset.onclick = function(){
    count = 0;
    countlabel.textContent = count;
}

increase.onclick = function(){
    count++;
    countlabel.textContent = count;
}

