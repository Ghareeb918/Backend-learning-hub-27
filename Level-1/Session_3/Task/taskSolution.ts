/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version

//this function makes it freeze because ts runs Sync by default 
function cookRice(){
   console.log("Rice starting...")
   for(let i = 0 ;i<1e9;i++);
   console.log("Rice done!")
}
cookRice()
 console.log("Am Farouk yells at the next customer")
// Non-blocking version

//this function doesn't make freeze because we added Async function 
async function cookRiceAsync(){
   console.log("Rice starting...")
   await setTimeout(()=>{},2000) 
   console.log("Rice done!")
}
cookRiceAsync()
console.log("Am Farouk yells at the next customer")

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------

function orderRice(callback:(massage:string)=>void){
   console.log("Calling the rice supplier...")
   setTimeout(callback,1000,"Rice delivered!");
} 

orderRice((message) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------


const koshariOrder =new Promise((resolve,reject)=>{
   setTimeout(resolve,2000,"Order ready! 🍝")
});

koshariOrder.then(
   (resolve)=>console.log(resolve)
).catch(
   (reject)=>console.log(reject)
)


const sauceOrder=new Promise((resolve, reject) => {
   setTimeout(reject,2000,"We're out of da2a!")
})
sauceOrder.then(
   (resolve)=>console.log(resolve)
).catch(
   (reject)=>console.log(reject)
)


// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(){
   return new Promise((resolve, reject) => {
      setTimeout(resolve,1000,"Rice ready")
   })   
}

function getChickpeas(rice:any){
      return new Promise((resolve, reject) => {
      setTimeout(resolve,1000,"Chickpeas ready, rice was: " + rice)
   })
}

function getSauce(chickpeas:any){
      return new Promise((resolve, reject) => {
      setTimeout(resolve,1000,"Sauce added, previous: " + chickpeas)
   })
}
getRice().then((rice)=>getChickpeas(rice)
.then((chickpeas)=>getSauce(chickpeas))
.then((resolve)=>console.log(resolve))
)
.catch((error)=>{
   console.log(error)
})


// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------

async function makeKoshari(){
   try{
   const rice= await getRice()
   const chickpeas= await getChickpeas(rice)
   const sauce= await getSauce(chickpeas)
   console.log(sauce)
   }
   catch (error){
      console.log(error)
   }
}

makeKoshari()