//JavaScript Datatypes//
//JavaScript has 8 Datatypes//
/*
Type------------Description
String	        A text of characters enclosed in quotes
Number      	A number representing a mathematical value
Bigint      	A number representing a large integer
Boolean     	A data type representing true or false
Object      	A collection of key-value pairs of data
Undefined   	A primitive variable with no assigned value
Null	        A primitive value representing object absence
Symbol	        A unique and primitive identifier
*/
//String
let color = "red";
let lastName = "Adam";
//Number
let length = 100;
let weight = 1.1;
//BigInt
let a = 12345678901234567890n;
let b = BigInt("12345678901234567890");
//Boolean
let c = true;
let d = false;
//Object
const person = {firstName:"Adam", lastName:"Dam"};
//Array object
const cars = ["Toyota", "Volvo", "Ford"];
//Date object
const date = new Date("2026-12-17");
//Underfined
let e;
let f;
//Null 
let g = null;
let h = null;
//Symbol
const i = Symbol();
const j = Symbol();

//The typeof Operator//
typeof ""
typeof "Adam"
typeof "Adam Dam"
typeof 0
typeof 123
typeof 3.14
typeof (1)
typeof (1 + 2)

//JavaScript Strings//
let carName1 = "Ford"; //Double quotes
let carName2 = 'BMW'; //Single quotes
let answer1 = "It's a car" //Single quote inside double quotes
let answer2 = "It 'Adam' car" //Single quotes inside double quotes
let answer3 = 'It "Adam" car' //Double quotes inside single quotes

//JavaScript Numbers//
let x1 = 10.00; //With decimals
let x2 = 10; //Without decimals

//Exponential Notation//
let k = 123e5; //12300000
let l = 123e-5; //0.00123

//JavaScript Booleans//
let m = 5;
(m == 8); //Equals false
(x != 8); //Equals true

//Empty Values//
let car = "";
