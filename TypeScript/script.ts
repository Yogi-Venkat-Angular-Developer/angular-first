// Data-Types : string , numbers , boolean , null , undefined , union , any , ? optional , inheritence ( Extented ) , arrays ( Tuples );

let str: string = "Hello Ts";
let num: number = 899;
let bool: boolean = true;
let nul : null = null ;
let undef;

// union It is used to defined two datatypes in a single variable;

let stNu : string | Number = 'HEllo Good - mOrning ';
stNu = 35;

let data : any = " string ";
data = 567;
data = true ;
data = null;

//functions in ts -----------------------------------------------------------------

// function required the parameter datatype and the return datatype ;

function sum(a : number , b : number): number {
  return a + b
};

console.log(sum(67 , 90));

// using void in the function 

function add(a : string , b : string ): void {
  console.log(a + b);
};

add("Hello" , "Good-Morning");

//Using optional operator ;

let dataFun = (a : number =34 , b : number , c ?: number) : void => {
  console.log(a + b )
}

dataFun(56,89 , 89);

//never ;

// function err (): never{
//   throw Error
// }

// err();

//Arrays in Ts ;

let arr : string[] = [ " Hello " , " World "];

let dataArr : (string|number)[]  = [ 455 , 667, "HELLO" , "Typescript"];

let tupArr : [ string , number , string ] = [ "This is" , 2010 , "TypeScript"];

//Enum : Which is accessable by the array access and the object set of constant values ;

enum month {
  jan,
  feb,
  mar,
  apr,
  may,
  jun,
  jul,
  aug,
  sep,
  opp,
  nov,
  dec
};

console.log(month.apr); // It shows the index of the name ;
console.log(month[4]); // it shows the out put as the text ;

console.log(`type script is introduced in the month of ${month[8]}`);

// object : There are two ways to declear the object ;
// interface which is return manually 

interface myObj {
  name : string,
  age :number,
  phoneNo:number,
};

interface myObj1 extends myObj {
  email : string
};

let obj : myObj1 = {
  name : "Karthick",
  age : 67,
  phoneNo : 9329932,
  email : "HElloContact233@gmail.com"
};

console.log(obj);

//classes in ts -------------------------------------------------------------------------------->
class Employes implements myObj1 {
  name ; age ; phoneNo ; email;
  constructor(n : string , a : number ,p : number , e : string){
    this.name = n 
    this.age = a
    this.phoneNo = p 
    this.email = e 
  }
};

let xyz = new Employes("google" , 200 , 8929 , "Funds@gmail.com");

console.log(xyz);

//Type Alias ; ---------------------------------------------------------------------->

type x = string

let data1 : x = "Google";

//Creating the new type alias to the object ;

type objData = {
  name : string,
  phoneNo: number,
  email? : string,
};

let newObj : objData={
  name : "Hello From Type Alias",
  phoneNo : 5,
};

console.log(newObj);

let funn = (a : x , b : x) : string => {
  return a + b
};

console.log(funn("Hello " , " Good - Moring From alias "));

// using type alias in the functions ;

// type funType = (a : num)

