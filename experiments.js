const input=require("prompt-sync")();

function passwordManager(){
let password="krishna_the_unworthy";

function changepassword(newpassword){
    
let c=input("enter the old password :");
if(c==password){
    password=newpassword;
    console.log("Password changed successfully!");
}
else{
    console.log("Wrong password.password not changed!")
}

}

function checkPassword(input){

 if(input==password){
    console.log("Acess Granted!");
 }
 else{
    console.log("Wrong Password!");
 }

}
return {checkPassword,changepassword};

}


const user=passwordManager();
user.password;

user.changepassword("krishna_does_not_deserve_being_loved");