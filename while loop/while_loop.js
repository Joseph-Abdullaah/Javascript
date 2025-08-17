// while loop = repeat code some code while some condition in true 
let username = "";
// check the condition and then execute code
while(username === "" || username === null){
    username = window.prompt(`you didn't enter you username`)
}

console.log(`hello ${username}`)


// execute code and then check the condition 

do{
    username = window.prompt(`you don't enter you username`)

}while (username === "" || username === null)

console.log(`hello ${username}`)

