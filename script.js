var nameerr = document.getElementById("nameerr")
var phoneerr = document.getElementById("phoneerr")
var emailerr = document.getElementById("emailerr")
var msgerr = document.getElementById("msgerr")
var suberr = document.getElementById("suberr");
function valid(){
    var name = document.getElementById("name").value;


    if(name.length == 0){
        nameerr.innerHTML = "Name is required"
        nameerr.style.color = "red"
        return 0;
    }
    if(!name.match(/^[a-zA-Z]*\s{1}[a-zA-Z]*$/)){
        nameerr.innerHTML = "write valid full name"
        nameerr.style.color = "red"
        return 0;
    
    }
        nameerr.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        nameerr.style.color = "green"
        return 1;

}
function validp(){
    var phone = document.getElementById("phone").value;


    if(phone.length == 0){
        phoneerr.innerHTML = "phone number is required"
        phoneerr.style.color = "red"
        return 0;
    }
     if(phone.length !== 11){
        phoneerr.innerHTML = "phone number should be 11 digits"
        phoneerr.style.color = "red"
        return 0;
    }
    if(!phone.match(/^[0-9]{11}$/)){
        phoneerr.innerHTML = "write valid phone number"
        phoneerr.style.color = "red"
        return 0;
    
    }
        phoneerr.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        phoneerr.style.color = "green"
        return 1;

}
function validt(){
   

    var text = document.getElementById("text").value;
var left = 20 - text.length
    if(left > 0){
        msgerr.innerHTML = left + " more characters left"
        msgerr.style.color = "red"
        return 0;
    }
        msgerr.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        msgerr.style.color = "green"
        return 1;

}
function valide(){

 var email = document.getElementById("email").value;
    if(email.length == 0){
        emailerr.innerHTML = "email is required"
        emailerr.style.color = "red"
        return 0;
    }
    if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
        emailerr.innerHTML = "write valid email"
        emailerr.style.color = "red"
        return 0;
    
    }
        emailerr.innerHTML = '<i class="fa-solid fa-circle-check"></i>'
        emailerr.style.color = "green"
        return 1;

}
function validf(){
    if(!valid() || !valide() || !validp() || !validt()){
        suberr.style.display = "block"
        suberr.innerHTML = "Fix your errors to submit"
        setTimeout(()=>{suberr.style.display = "none"},3000)
        return false;
    }
}
