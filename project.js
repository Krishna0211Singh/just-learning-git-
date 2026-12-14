//EXPENSE TRACKER MODULE;
// kya kya chahiye ..--->title(kaha),amount,category(gym equipment,food etc.)-ye ek function me aa jaynge 
//gettotal()&getremaining()--;;; monthly budget is the pocket money.
//•	The expense list and the id counter must not be reachable from outside (tracker.expenses should be undefined).
//•	Use only const/let, ===, and ?? for defaults.
//•	At the bottom of the file, add a // tests block with at least 10 console.log checks, including invalid input wrapped in try/catch.

const prompt = require('prompt-sync')();
console.log("HELLO SIR/MA'AM, WELCOME TO EXPENSE TRACKER .");


let name = prompt("Please Enter your Beautiful Name:");
let pocketmoney=Number(prompt("please enter your monthly income:"));


monthly_expenses(pocketmoney);
function monthly_expenses(amt){
    
    let question=Number(prompt("Of how many items do u need to calculate expense?"));
    let titles=[],amounts=[];categories=[];
   let start=Number(prompt("Would u like to start calculating and storing your expenses ?"));   
   if (start){
   for(let i=0;i<question;i++){
    let t=prompt("enter the title of expense:");
    titles.push(t);
    let a=Number(prompt("enter the amount:"));
    amounts.push(a);
    let c=prompt("what was the category ?:");
    categories.push(c)
}}
else{
    console.log("AS YOU WISH DEAR MA'AM/SIR");
    return;
}

function get_total(){
         let sum=0;    
    for(let i=0;i<question;i++){
        sum=sum+amounts[i];
    }
    return sum;
}
console.log("the total amount that you spent=",get_total());

function get_remaining(){
   return  pocketmoney-get_total()
}
console.log("The remaining balance is=",get_remaining());  

}
