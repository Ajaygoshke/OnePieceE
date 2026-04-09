
let email=document.getElementById("email");
let password=document.getElementById("password");

let btn=document.getElementById("btn");

async function login(){
    let res=await fetch("http://localhost:3000/user?email="+email.value,{
        method:"GET"
    })
    let jsonres= await res.json();
    if(jsonres.length==0){
        alert("User not found");
    }else{
        if(jsonres[0].password===password.value){
            location.replace("index.html");
        }else{
            alert("invalid details");
        }
    }
} 

btn.onclick = function(event){
 event.preventDefault();
 if(email.value==""||password.value==""){
    alert("fill the details");
    return;
 }
 login();
}