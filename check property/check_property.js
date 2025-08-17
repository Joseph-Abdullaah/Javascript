// .checked = property that determine the checked state of an
//            html checkbox or radio button element
//            returns true if it checked 

const mycheckbox = document.getElementById("mycheckbox");
const visabtn = document.getElementById("visabtn");
const masterbtn = document.getElementById("masterbtn");
const paypalbtn = document.getElementById("paypalbtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){
    if (mycheckbox.checked){
        subResult.textContent = `you are Subscribed `

        if (visabtn.checked){
            paymentResult.textContent = "you are paying with Visa";
    
        }
    
        else if (masterbtn.checked){
            paymentResult.textContent = "you are paying with Mastercard";
        }
    
        else if (paypalbtn.checked){
            paymentResult.textContent = "you are paying with Paypal";
        }
    
        else{
            paymentResult.textContent = "you must select a payment method"
        }
    

    }
    else {
        subResult.textContent = "you are not subscribed!"
    }

    

}
