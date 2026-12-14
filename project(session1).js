
function expenseTracker() {
    let balance = 20000;
    let expense = 0;

    let housing = 0;
    let sports_equipment = 0;
    let food = 0;
    let clothing = 0;

    function addExpense(amount, category_id) {
        amount = Number(amount);

        switch (category_id) {
            case "housing":
                housing += amount;
                break;

            case "sports_equipment":
                sports_equipment += amount;
                break;

            case "clothing":
                clothing += amount;
                break;

            case "food":
                food += amount;
                break;

            default:
                console.log("Invalid category!");
                return;
        }

        expense += amount;
        console.log("Expense added!");
    }

    function removeExpense(category_id) {
        let amount = 0;

        switch (category_id) {
            case "housing":
                amount = housing;
                housing = 0;
                break;

            case "sports_equipment":
                amount = sports_equipment;
                sports_equipment = 0;
                break;

            case "clothing":
                amount = clothing;
                clothing = 0;
                break;

            case "food":
                amount = food;
                food = 0;
                break;

            default:
                console.log("Invalid category!");
                return;
        }

        expense -= amount;
        console.log("Expense removed!");
    }

    function get_total() {
        console.log("The total expense is =", expense);
    }

    function get_remaining() {
        console.log("The remaining amount =", balance - expense);
    }

    function get_summary() {
        console.log("The amount spent on housing =", housing);
        console.log("The amount spent on clothing =", clothing);
        console.log("The amount spent on food =", food);
        console.log("The amount spent on sports equipment =", sports_equipment);
    }

    return {
        get_remaining,
        get_summary,
        get_total,
        addExpense,
        removeExpense
    };
}



const user = expenseTracker();


user.get_total();
user.get_remaining();
user.get_summary();



