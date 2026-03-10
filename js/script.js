$(document).ready(function(){

// CHECK LOGIN SESSION

if(window.location.pathname.includes("profile.html")){

var user = localStorage.getItem("user");

if(!user){

alert("Please login first");

window.location.href="login.html";

}

}


// REGISTER

$("#registerBtn").click(function(){

var name=$("#name").val();
var email=$("#email").val();
var password=$("#password").val();

$.ajax({

url:"php/register.php",
type:"POST",

data:{
name:name,
email:email,
password:password
},

success:function(response){

alert(response);

}

});

});


// LOGIN

$("#loginBtn").click(function(){

var email=$("#loginEmail").val();
var password=$("#loginPassword").val();

$.ajax({

url:"php/login.php",
type:"POST",

data:{
email:email,
password:password
},

success:function(response){

if(response=="success"){

localStorage.setItem("user",email);

alert("Login Successful");

window.location.href="profile.html";

}
else{

alert("Invalid Login");

}

}

});

});


// SAVE PROFILE

$("#saveProfile").click(function(){

var age=$("#age").val();
var dob=$("#dob").val();
var contact=$("#contact").val();
var address=$("#address").val();

var email=localStorage.getItem("user");

$.ajax({

url:"php/profile.php",
type:"POST",

data:{
age:age,
dob:dob,
contact:contact,
address:address,
email:email
},

success:function(response){

alert(response);

}

});

});


// LOGOUT

$("#logoutBtn").click(function(){

localStorage.removeItem("user");

alert("Logged out successfully");

window.location.href="login.html";

});

});