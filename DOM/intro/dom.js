// DOM = document object model 
//       {} object that represent the page you see in the web browser
//       and provides you with an API to interact with it
//       web browser construct the DOM when it loads an HTML document
//       and structures all the element in tree-like representation 
//       javascript can access the DOM dynamically 
//       change the content, structure and style of a webpage
//

console.log(document); // show html document structure 
console.dir(document); // to show all the methods of document

document.title = "my website"
document.body.style.backgroundColor = "hsl(0, 0%, 15%)"