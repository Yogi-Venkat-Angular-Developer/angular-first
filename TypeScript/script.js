// Data-Types : string , numbers , boolean , null , undefined , union , any , ? optional , inheritence ( Extented ) , arrays ( Tuples );
var str = "Hello Ts";
var num = 899;
var bool = true;
var nul = null;
var undef;
// union It is used to defined two datatypes in a single variable;
var stNu = 'HEllo Good - mOrning ';
stNu = 35;
var data = " string ";
data = 567;
data = true;
data = null;
//functions in ts -----------------------------------------------------------------
// function required the parameter datatype and the return datatype ;
function sum(a, b) {
    return a + b;
}
;
console.log(sum(67, 90));
// using void in the function 
function add(a, b) {
    console.log(a + b);
}
;
add("Hello", "Good-Morning");
//Using optional operator ;
var dataFun = function (a, b, c) {
    if (a === void 0) { a = 34; }
    console.log(a + b);
};
dataFun(56, 89, 89);
//never ;
// function err (): never{
//   throw Error
// }
// err();
//Arrays in Ts ;
var arr = [" Hello ", " World "];
var dataArr = [455, 667, "HELLO", "Typescript"];
var tupArr = ["This is", 2010, "TypeScript"];
//Enum : Which is accessable by the array access and the object set of constant values ;
var month;
(function (month) {
    month[month["jan"] = 0] = "jan";
    month[month["feb"] = 1] = "feb";
    month[month["mar"] = 2] = "mar";
    month[month["apr"] = 3] = "apr";
    month[month["may"] = 4] = "may";
    month[month["jun"] = 5] = "jun";
    month[month["jul"] = 6] = "jul";
    month[month["aug"] = 7] = "aug";
    month[month["sep"] = 8] = "sep";
    month[month["opp"] = 9] = "opp";
    month[month["nov"] = 10] = "nov";
    month[month["dec"] = 11] = "dec";
})(month || (month = {}));
;
console.log(month.apr); // It shows the index of the name ;
console.log(month[4]); // it shows the out put as the text ;
console.log("type script is introduced in the month of ".concat(month[8]));
;
;
var obj = {
    name: "Karthick",
    age: 67,
    phoneNo: 9329932,
    email: "HElloContact233@gmail.com"
};
console.log(obj);
//classes in ts -------------------------------------------------------------------------------->
var Employes = /** @class */ (function () {
    function Employes(n, a, p, e) {
        this.name = n;
        this.age = a;
        this.phoneNo = p;
        this.email = e;
    }
    return Employes;
}());
;
var xyz = new Employes("google", 200, 8929, "Funds@gmail.com");
console.log(xyz);
var data1 = "Google";
var newObj = {
    name: "Hello From Type Alias",
    phoneNo: 5,
};
console.log(newObj);
var funn = function (a, b) {
    return a + b;
};
console.log(funn("Hello ", " Good - Moring From alias "));
