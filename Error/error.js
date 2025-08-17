// Error = an object that is created to represent a problem that occurs
//         occur often when user input or establishing a connection

// try{} enclose code that might potentially cause an error
// catch{} catch and handle any thrown error from try {}
// finally {} = (optional) always executes. used mostly for clean up
//              ex. close files, close connection, release resources 

//  when an error occurs, the rest of the program is not executed
// but when we use error handling the program is executed


try{
    console.log(x);
}
catch(error){
    console.error(error);
}




try {
    const dividend = Number(window.prompt("Enter dividend"));
    const divisor = Number(window.prompt("Enter divisor"));

    if (divisor === 0) {
        throw new Error("divisor cannot be 0");
    }

    const result = dividend / divisor;
    console.log(result);
} catch (error) {
    console.error(error);
}


console.log("you have reached the end of the program")