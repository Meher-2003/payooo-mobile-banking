// login button functionality
document.getElementById('login-btn').addEventListener('click', function(e){
    e.preventDefault();
    const mobileNum= 12233445566;
    const pin= 1556;

    const numValue= document.getElementById('mobile-num').value
    const newNumValue=parseInt(numValue);

    const pinValue= document.getElementById('pin-num').value
    const newPinValue=parseInt(pinValue);

    if(newNumValue=== mobileNum && newPinValue===pin){
        window.location.href="./home.html";
    }
    else{
         alert('Invalid Credentials');
    }
})