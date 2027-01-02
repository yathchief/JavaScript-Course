//JavaScript Functions//
//JavaScript Functions//
//Functions Run When You Call Them//
function sayHello() {
    return "Hello World";
}
let greeting = sayHello();
document.getElementById("demo").innerHTML = greeting;
//Result//
/*
Hello World
*/

//JavaScript Function Syntax//
function multiply(a, b) {return a * b;}
let result = multiply(4, 3);
document.getElementById("demo").innerHTML = "The result is " + result;
//Result//
/*
The result is 12
*/

//A Function Can Be Used Many Times//
function add (a, b) {
    return a + b;
}
let sum1 = add (5, 5);
let sum2 = add(50, 50);
document.getElementById("demo").innerHTML = "The result are " + sum1 + " and " + sum2;
//Result//
/*
The result are 10 and 100
*/

//Local Variables//
let text = "Outside: " + typeof cancelAnimationFrame;
document.getElementById("demo").innerHTML = text;
function myFunction() {
    let carName = "Toyota";
    let text = "Inside: " + typeof carName + " " + carName;
    document.getElementById("demo").innerHTML = text;
}
//Result//
/*
Outside: undefined
Inside: string Toyota
*/

//Functions Used as Variables//
let text1 = "The temperature is " + toCelsius(77) + " Celsius. ";
document.getElementById("demo").innerHTML = text1;
function toCelsius(fahrenheit) {
    retuurn (5/9) * (fahrenheit);
}
//Result//
/*
The temeprature is 25 Celsius.
*/

//Invoking JavaScript Functions//
//Function Invocation//
function sayHello() {
    return "Hello World";
}
sayHello();
//Result//

//Using the Returned Value//
function sayHello() {
    return "Hello World";
}
let greeting1 = sayHello();
document.getElementById("demo").innerHTML = greeting1;
//Result//
/*
Hello World
*/

//Displaying the Result//
function sayHello() {
    return "Hello World";
}
document.getElementById("demo").innerHTML = sayHello();
//Result//
/*
Hello World
*/

//Calling a Function Many Times//
function sayHello() {
    return "Hello World";
}
let a = sayHello();
let b = sayHello();
let c = sayHello();
document.getElementById("demo").innerHTML = a + "<br>" + b + "<br>" + c;
//Result//
/*
Hello World
Hello World
Hello World
*/

//Functions are Invoked with ()//
function toCelsius(fahrenheit) {
    return (5/9) * (fahrenheit - 32);
}
let value = toCelsius(77);
document.getElementById("demo").innerHTML = "The value is " + value;
//Result//
/*
The value is 25
*/

//Calling vs Referencing a Function//
function sayHello() {
    return "Hello World";
}
let text2 = sayHello;
document.getElementById("demo").innerHTML = text2;
//Result//
/*
function sayHello() { return "Hello World"; }
*/

//Functions Can Be Called from Anywhere//
function sayHello() {
    return "Hello World";
}
function showHello() {
    document.getElementById("demo").innerHTML = sayHello;
}
showHello();
//Result//
/*
Hello World
*/

//JavaScript Function Parameters//
function multiply(a, b) {
    return a * b;
}
let result1 = multiply(4, 3) 
document.getElementById("demo").innerHTML = "The result is " + result1;
//Result//
/*
The result is 12
*/

//Functions with One Parameter//
function sayHello(name) {
    return "Hello " + name;
}
let greeting2 = sayHello("John");
document.getElementById("demo").innerHTML = greeting2;
//Result//
/*
Hello John
*/

//Functions with Multiple Parameters//
function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}
let name = fullName("John", "Dam");
document.getElementById("demo").innerHTML = "The name is " + name;
//Result//
/*
The name is John Dam
*/

//Incorrect Parameters//
