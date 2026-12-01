/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */


/**
 * This
 * is
 * task
 * 1️⃣3️⃣
 */


// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="Ahmed"
const pizzaFlavor ="pepperoni"


// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel =10
console.log(typeof hungerLevel)
let isPizzaHot =true
console.log(typeof isPizzaHot)
let deliveryAddress ="Egypt Cairo"
console.log(typeof deliveryAddress)


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
var eq=Number("85")+15+true
console.log(eq)


// ==========================================
// 4️⃣ Basic Operators
// ==========================================
var pizza_cost=100
var tip=10
var totalBill = pizza_cost + tip;
var minutesWaiting = 45 + 15;
console.log(((minutesWaiting%2)?"Odd":"Even"))


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
var fr_op=2 + 3 * 4 - 1;//2+12-1=13
console.log(fr_op)
var sec_op=(2 + 3) *(4 - 1);//5*3=15
console.log(sec_op)


// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot&&hungerLevel>7)
    console.log("OPEN THE DOOR AND SPRINT")
else if(hungerLevel>=5&&hungerLevel<=7)
    console.log("Walk, you have dignity")
else 
    console.log("Order sushi next time")


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
var check = hungerLevel > 5; //it returns true or false 
//checks the value if it true it performs the action 
if(check){
    console.log("Check is True")
}


// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase())
console.log(pizzaFlavor.length)
console.log(pizzaFlavor.includes("pepper"))


// ==========================================
// 9️⃣ Template Literals
// ==========================================
console.log(`studentName:-${studentName}\tpizzaFlavor:-${pizzaFlavor}\ttotalBill:-${totalBill}\nminutesWaiting:-${minutesWaiting}`)


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings =[1,2,3]
let order ={customer:studentName,flavor:pizzaFlavor,isDelivered:false}
console.log(order.isDelivered)
var isPizzaArrived=true
if(isPizzaArrived)
    order.isDelivered=true
console.log(order.isDelivered)

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

//calculateTotal it returns sum of price and tip
function calculateTotal(price, tip){return price+tip}
let ArrowcalculateTotal=(price,tip)=> price+tip;
console.log(`Normal function:-${calculateTotal(100,15)}\nArrow Function:- ${ArrowcalculateTotal(100,15)}`)

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let arr=["Ahmed", "Sara", "Mona", "Tarek"]
for(let i=0;i<arr.length;i++){
    console.log(`Delivering to ${arr[i]}...`);
    if(arr[i]==="Ahmed")
        break;
}

// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
