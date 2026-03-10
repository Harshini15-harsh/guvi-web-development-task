<?php

$conn = new mysqli("localhost","root","","guvi_db");

$email = $_POST['email'];
$age = $_POST['age'];
$dob = $_POST['dob'];
$contact = $_POST['contact'];
$address = $_POST['address'];

$stmt = $conn->prepare("INSERT INTO profiles(email,age,dob,contact,address) VALUES (?,?,?,?,?)");
$stmt->bind_param("sssss",$email,$age,$dob,$contact,$address);

if($stmt->execute()){
    echo "Profile Saved Successfully";
}else{
    echo "Error saving profile";
}

?>