// //Required javascript topics for andgular ;

// //Topics of js ;
// // call-Back in javascript ;
// // DataTypes;
// // operators ( arthamatic operator , logical operator , comparision operator ) ? : : ++ (Increament) ; --(decreament);
// // loops and control statements; For - of -In ;
// // forEach and map
// //lexical Scope : call , apply and bind;

// // Topic -1 ;
// // call-Back in javascript ;-----------------------------------------------------------------------;
// function x (nums){
// let sum = 0;
// for(let i = 0 ; i <= nums ; i++){
//   sum = sum + i
// }
// return sum
// };
// console.log(x(7));

// //function y is a higher order function ;
// function y (a ,x){
// console.log( a ,x);
// return x
// }

// console.log(y(5 ,x));

// //Data-Types ;

// let str = "string" Methods : case , toString , slice(sarting index , ending index) , split("") -> divided into single letter and by giving space it will into one new array , join();joins the array and make it into string ;

// let num = 99; Type Conversion -> Number(DataNumbers) , +(DataNumbers)

// let bool = true; !is used to toogle the data ;
// let nul = null;
// let undef = undefined;
// let dingInt  = 131313232536527n;

// Operator
// Arthamatic operator ( + , - , * , / , % , ++ , -- , **)
// logical operator ( && , || , !) And , or , not ( both should be true in -> And )
// comparasion operator ( === , == , !==, !=) Strict equality lose ( Type + value ) , lose Equality
// -> (only comparision of the value )
// //loops , Control - statements ;-------------------------------------------------------------------;

// //standard for basic for loop;
// arr = [ 2, 3, 4, 5, 6, 7, 8];

// for(let i =0 ; i <= arr.length ; i++){
//   console.log(arr[i]);
// };

// //The another loop is for of loop;

// for(let i of arr){
//   console.log(i);
// };

// for(let ind in arr){
//   console.log(ind);
// };

// //ForEach; is a callback function;-----------------------------------------------------------------;
// // (It just loop over the elements)

// let newArr = ["Hi" , "HEllo" , "Good - Morning" , "JavaScript"];

// newArr.forEach(
//   (i)=> {
//     console.log(i);
//   }
// );

// // map method : map method is also a callBack function which is calling a function inside a function;
// // (returns a new Array)

// const k = newArr.map((data ) => {
//   console.log(data);
//   return data.length-3
// });

// console.log(k);

// //Fliter : Which is used to filter between the array data or the structure data ;
// // (REturns a new array )
// let numArr = [ 45, 55, 67, 88, 99]
// const a = numArr.filter((data) => {
//   console.log(data);
//   return data%2==0
// });

// console.log(a);

// // Reduce : This is the method which returns a single value like string a number or object  accumaled from all elements;

// syntax : const sum = numbers.reduce((accumulater , current Value ) => {
// }, accumulatar value );

//   let numbers = [ 30 , 30 , 40 , 40];

//   const sum = numbers.reduce((accumulator , currentValue ) => {
//     //Reduce don't create the new array itirate in the same ;
//     return accumulator + currentValue
//   }, 20);

//   console.log(sum);

//   // Example :
//   // Calucate the cost of the items in the list
//   const cart = [
//   { item: 'Laptop', price: 1000 },
//   { item: 'Mouse', price: 25 },
//   { item: 'Keyboard', price: 75 }
// ];

// const totalPrice = cart.reduce((accumulater , currentValue) => {
//   return accumulater + currentValue.price
// }, 0)

// console.log(totalPrice);

// // Example - 2 ;

// let products  = [
//   {name : "Laptop" , price : 32000},
//   {name : "Mobile" , price : 8000},
//   {name : "Car" , price : 420000},
//   {name : "House" , price : 32000000},
//   {name : "Cloths" , price : 16000},
//   {name : "shoes" , price : 3200},
//   {name : "Wages" , price : 4900},
// ]

// const items = [ "Mobile" , "Car"]

// const totalBill = products.filter((product)=> {
// return items.includes(product.price)
// }).reduce((accumulator , currentValue) => {
//   return accumulator + currentValue
// } , 0);

// console.log(totalBill);

//Modifying to findout the specific

// //lexical Scoping ;------------------------------------------------------------------------------;
// //call, applied, bind;

// //Call Method ;

// let obj = {
//   name : "Raja",
//   age  : 200,
// };

//     function print () {
//     console.log(this.name , this.age);
//   }
//call;

// print.call(obj);

// //apply;
// print.apply(obj , [4, 5]);

// //bind ;

// let d = print.bind();

// console.log(d);
// d();

// // Arrow and Normal Function------------------------------------------------------------------;

// // Most Important Topics in javascript;
// // Events;
// // Fetch ;
// // Promise;
// // Classes;
// // modules;

// //Fetch ( Xml http request);

// //Rest Api's are in the format of json ;

// // Web api ; document ; - Browser topics

// // Api = Application programming interface;

// // js is sigle thread syncronious language which is like performaning the task line by line ;

// //pending and full fill or reject ;

// const data = fetch(`https://dummyjson.com/recipes`).then((res) => res.json() ).then((matter) => console.log(matter));

// async function  fetchData (){
//   const res = await fetch(`https://dummyjson.com/recipes`)
//   const data = res.json();
//   console.log(data);
// }

// fetchData();

// const apiData = fetch(``).then((res) => res.json() ).then((data) => console.log(data));

// fetch(`https://dummyjson.com/recipes`).then((res) => res.json() ).then((data) => console.log(data));

// async function data(){
//   const fetc = await fetch(`https://dummyjson.com/recipes`)
//   const res = await fetc.json();
//   const data = res;
//   console.log(data);
// }

// data()

//=-----------------------------------------------------------------------------------------------
//clouser Function ;

// example :  if you have a note and you put that note inside the backpack and give that to your friend and your outer function is like giving the access to the inner function which is already run and the your friend can access the the note and the data of the backpack ;

// function outerfun (){
//   let count = 0;
//   function innerFun(){
//     count++
//     console.log(count);
//   };

//   return innerFun;
// };

// const result = outerfun();

// result();

// function createCount (){
//   let count  = 0;
//   return {
//     increament : function (){
//       count++
//       console.log(count);
//     },
//     decreament : function ()
//     {
//       count--
//       console.log(count);
//     },
//     getValue : function (){
//       return count
//     }
//   }
// };

//Task of Fetch ;

async function dataFet() {
  const fetc = await fetch(`https://dummyjson.com/products`);
  const data = await fetc.json();
  console.log(data);
}

// dataFet();

//Classes ---------------------------------------------------------------------------------------->

// Fucntion orientaed programming ; class is a collection objects

class Iphone {
  //Let var const don't write ;
}
console.log(typeof Iphone);
