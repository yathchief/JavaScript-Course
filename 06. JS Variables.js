//JavaScript Variables//
//using let
let x = 5;
let y = 6;
let z = x + y;
document.getElementById("demo").innerHTML = "The value of z is " + z;
//using const
const a = 5;
const b = 6;
const c = a + b;
document.getElementById("demo").innerHTML = "The value of c is " + c;

//JavaScript Underscore (_)//
let _lastName = "Johnson";
let _x = 2;
let _100 = 5;
document.getElementById("demo").innerHTML = _x + _100;

//JavaScript Dollar Sign $//
let $ = "Hello World";
let $$$ = 10;
let $myMoney = 100;
document.getElementById("demo").innerHTML = $$$ + $myMoney;

//Using let//
let carName;
carName = "TOYOTA"
//Create a variable called carName and assign the value//
let bicycleName = "GIANT"
document.getElementById("demo").innerHTML = bicycleName;


//Using const//
const bikeName = "Honda";

//Using a Mixed//
const price1 = 10;
const price2 = 20;
let total = price1 + price2;
document.getElementById("demo").innerHTML = "The total is: " + total;

//Declaring a Variable Automatically(Not Recommended)//
d = 10;
e = 20;
f = d + e;
document.getElementById("demo").innerHTML = "The value of f is " + f;

//Declaring a Variable Using va(Not Recommended)//
var g = 10;
var h = 20;
var i = g + h;
document.getElementById("demo").innerHTML = "The value of i is " + i;

//JavaScript Data Types//
const pi = 3.14;
let person = "John Doe";
let answer = "Yes I am";
document.getElementById("demo").innerHTML = pi + "<br>" + person + "<br>" + answer;

//One Statement, Many Variables//
let customer = "Jake", shipName = "Titanix", price = 200;
document.getElementById("demo").innerHTML = shipName;
//A declaration can span multiple lines//
let human = "Adam",
scooterName = "Sagway",
totalprice = 200;
document.getElementById("demo").innerHTML = scooterName;

//JavaScript Arithmetic//
let j = 5 + 2 + 3;
document.getElementById("demo").innerHTML = j;
// add strings, but strings will be concatenated//
let k = "John" + " " + "Doe";
let l = "5" + 2 + 3; //EX2
let m = 2 + 3 + "5"; //EX3
