

function expenseTracker(){
    let balance=20000;
  let expense=0;
  let category={housing,sports_equipment,food,clothing};

   function addExpense(amount,category_id){
          expense+=Number(amount);
          switch(category_id){
    case "housing":
        expense+=housing;
        console.log("Expense id added!");
        break;
    case "sports_equipment":
        expense+=sports_equipment;
          console.log("Expense id added!");
        break;   
    case "clothing":
        expense+=clothing;
          console.log("Expense id added!");
          break;
    case "food":
        expense+=food;
          console.log("Expense id added!");
        break;
 }
        }
         

function removeExpense(category_id){
 switch(category_id){
    case "housing":
        expense-=housing;
        console.log("Expense id removed!");
        break;
    case "sports_equipment":
        expense-=sports_equipment;
          console.log("Expense id removed!");
        break;   
    case "clothing":
        expense-=clothing;
          console.log("Expense id removed!");
          break;
    case "food":
        expense-=food;
          console.log("Expense id removed!");
        break;
 }
}

function get_total(){
 console.log("The total expense is=",expense);
}

function get_remaining(){
console.log("The remaining amount=",balance-expense);

}

function get_summary(){
    console.log("The amount spent on housing=",housing);
    console.log("The amount spent on clothing=",clothing);
    console.log("The amount spent on food=",food);
    console.log("The amount spent on sports equipments=",sports_equipment);

}


return {get_remaining,get_summary,get_total,addExpense,removeExpense};
}


const user=expenseTracker();
console.log("current balance=",user.balance);
user.addExpense(1000,user.housing);
user.addExpense(1000,user.sports_equipment);
user.removeExpense(user.housing);
user.get_total();
user.get_remaining();
user.get_summary();