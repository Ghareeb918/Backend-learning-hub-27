/*
* Part 0 - The Buggy JavaScript

*function calculateOrderTotal(items, discount){
*    let total=0;
*    for(i in items)
*        total+=items.price*items.quantite
*    return total-discount;
*}
*let order={
*    customer: "Layla",
*    items:[{ price: "250 EGP", quantity: 2 },{ price: 100, quantity: 1 }]
*}
*    console.log(calculateOrderTotal(order.items, "50"))
*    console.log(order.shippingAddress.city)
* 
*
*/

// ============================================================
// Part 1 - Add Types
// ============================================================

// function calculateOrderTotal(items:{price:number,quantity:number}[], discount:number):number{
//     let total=0;
//     for(let i=0;i<items.length;i++)
//         total+=items[i].price*items[i].quantity
//     return total-discount;
// }
// let order={
//     customer: "Layla",
//     items:[{ price: "250 EGP", quantity: 2 },{ price: 100, quantity: 1 }]
// }
// console.log(calculateOrderTotal(order.items, "50"))
// console.log(order.shippingAddress.city)

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus ="pending"|"shipped"|"delivered"|"cancelled"
let canCancelOrder = (status: OrderStatus): boolean => {
    if(status==="pending"||status==="shipped")
        return true
    else 
        return false;    
}
console.log(canCancelOrder("pending"))
console.log(canCancelOrder("delivered"))
// console.log(canCancelOrder("refunded"))


// ============================================================
// Part 3 - Warehouse Bins
// ============================================================
type WarehouseBin =[aisle:number, shelf:number];
var vaariable:WarehouseBin =[4,12]
// vaariable=[12,"A"]



// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product{
    id: string, 
    name: string,
    price: number,
    costPrice: number
}
interface OrderItem{
    product: Product, 
    quantity: number
}
interface Order{
    id: string, 
    customer: string, 
    items: OrderItem[], 
    status: OrderStatus,
    shippedAt?: string,
    readonly createdAt: string
}

// b) Create some data //
let product:Product ={
    id:"101",
    name:"Product",
    price:400,
    costPrice:500
}
let pendingOrder :Order={
    id:"105",
    customer:"Layla",
    status:"pending",
    createdAt:new Date().toISOString(),
    items:[{product:product,quantity:100}]

}

// console.log(pendingOrder)
// console.log(product)

// c) Ship it //
pendingOrder.status="shipped"
pendingOrder.shippedAt=new Date().toISOString()
// pendingOrder.status = "refunded"

// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01"

// e) Update the total function //

function calculateOrderTotal(items:OrderItem[], discount:number=0):number{
    let total=0;
    for(let i=0;i<items.length;i++)
        total+=items[i].product.price*items[i].quantity
    return total-discount;
}
console.log(calculateOrderTotal(pendingOrder.items))

// ============================================================
// Part 5 - Type Narrowing
// ============================================================
let products:Product[]=[product]
function findProductById (id:string|number):Product|undefined{
    if(typeof id==='number')
        id=id.toString();
    let find=products.find((prod)=>(prod.id===id))
    if(find)
        console.log(find)
    else 
        console.log("There is no product with this ID.")
    return find
}
console.log("string test")
findProductById("101")
console.log("Number test")
findProductById(101)
console.log("wrong number test")
findProductById(102)




// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(arr:T[]):(T|undefined){
    return (arr[0])
}
console.log(getFirst<OrderItem>(pendingOrder.items))
console.log(getFirst<String>(["First","Second"]))
console.log(getFirst([]))


interface ApiResponse<T> {
  data: T;
  message: string;
}
let tr1:ApiResponse<Product>
let tr2:ApiResponse<Order>={data:pendingOrder,message:"sald"};
// tr2.data="tryToAssign"

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct=Omit<Product,'id'>

type ProductPreview=Pick<Product,'id'|'name'>

type ProductUpdate=Partial<NewProduct>;
type PublicProduct=Omit<Product,'costPrice'>;

let cur_id=0;
function createProduct(input: NewProduct): Product{
    let id={id:cur_id.toString()}
    cur_id++;
    return {...id,...input};
}
let ne:NewProduct={
    name:product.name,
    price:564,
    costPrice:456
}
console.log(createProduct(ne))

function updateProduct(product: Product, changes: ProductUpdate): Product{
    return {...product,...changes};
}

let pro_change:ProductUpdate={
    name:"new_name"
}
console.log(updateProduct(product,pro_change))

function toPublicProduct(product: Product): PublicProduct{
    //I don't know a better way to copy.
    let new_product:PublicProduct={
        id:product.id,
        name:product.name,
        price:product.price
    }
    return {...new_product}
}


let public_product=toPublicProduct(product);
console.log(public_product)
// public_product.costPrice