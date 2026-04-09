
let userName=document.getElementById("username");
let email=document.getElementById("email");
let password=document.getElementById("password");
let btn =document.getElementById("btn");

async function register(){




let data=await fetch("http://localhost:3000/user?email="+email.value,{method:"GET"})
let jsondata= await data.json();
if(jsondata.length>0){
    alert("User Already Exsist");
    return;
}




   let res=await fetch("http://localhost:3000/user",{
        method:"POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: userName.value,
            email: email.value,
            password: password.value
        })
    })
    
    location.replace("login.html");
}
btn.onclick =function(event){
    event.preventDefault();
    if(userName.value==""||email.value==""||password.value==""){
        alert("fill the input")
        return;
    }
    register();
 }