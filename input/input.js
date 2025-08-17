// 1- window prompt
// 2- getting html text box



// window.prompt
let user = window.prompt("enter you name");
console.log(user)




// html text box

let username;

document.getElementById('button').onclick = function(){
    // 
    username = document.getElementById('username').value;
    document.getElementById('h1').textContent = `hello ${username}`;
    console.log(username);
}
