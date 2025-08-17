// callback = function the is passed as an argument 
//            to another function



function sayHello(callback){
    console.log("hello");
    callback();
}

function goodBye(){
    console.log("goodbye");
}

sayHello(goodBye);


function add(callback, a, b){
    let result = a + b;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}

add(displayConsole, 5, 5);