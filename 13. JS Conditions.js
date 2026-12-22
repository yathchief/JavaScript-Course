//Parameters//
/*
Parameter----------Description
condition	    Required. The condition to be tested. An expression that evaluates to true or false.
?	            Required. The operator separating the condition from the expressions.
expression1	    Required. The value to return if the condition is true.
:	            Required. The operator separating the expressions.
expression2	    Required. The value to return if the condition is false.
*/

//JavaScript if//
//The JavaScript if Statement//
let age = 18;
let text = "You can Not drive!";
if (age >= 18) {
    text = "You can drive!";
}
document.getElementById("demo").innerHTML =text;
//Result//
/*
You can drive!
*/

//Nested if//
let age1 = 16;
let country1 = "USA";
let text1 = "You can Not drive!";
if (country == "USA") {
    if (age1 >= 16) {
        text1 = "You can drive!";
    }
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
You can drive!
*/

//Nested if logical AND operator//
let age2 = 16;
let country2 = "USA";
let text2 = "You can Not drive!";
if (country == "USA" && age >= 16) {
    text = "You can drive!";
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
You can drive!
*/

//JavaScript else//
//The else Statement//
const hour = new Date().getHours();
let greeting;
if (hour < 18) {
    greeting = "Good day";
}else {
    greeting = "Good evening";
}
document.getElementById("demo").innerHTML = greeting;
//Result//
/*
Good evening
*/

//The else if Statement//
const time = new Date().getHours();
let greeting1;
if (time < 10) {
    greeting = "Good morning";
} else if (time < 20) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
document.getElementById("demo").innerHTML = greeting1;
//Result//
/*
Good evening
*/
//The else if Statement Math.random()//
let text3;
if (Math.random() < 0.5) {
    text = "<a href='https://www.google.com'>Visit Google</a>"
} else {
    text = "<a herf='https://wwf.org'>Visit WWF</a>"
}
document.getElementById("demo").innerHTML = text3;
//Result//
/*
Visit WWF
*/

//The JavaScript Ternary Operator//
let age3 = 16;
let text4 = (age < 18) ? "Minor" : "Adult";
document.getElementById("demo").innerHTML = text4;
//Result//
/*
Minor
*/
//Using the ternary operator//
let price = 10;
let isMember = true;
let discount = isMember ? 0.2 : 0;
let total = 10 - (price * discount)
document.getElementById("demo").innerHTML = "The price is " + total;
//Result//
/*
The price is 8
*/

//JavaScript Switch Statement//
//Switch Control Flow//
let day;
let date =new Date().getDay();
switch (date) {
    case 0: day = "Sunday";
    break;
    case 1: day = "Monday";
    break;
    case 2: day = "Tuesday";
    break;
    case 3: day = "Wednesday";
    break;
    case 4: day = "Thursday";
    break;
    case 5: day = "Friday";
    break;
    case 6: day = "Saturday";
}
document.getElementById("demo").innerHTML = "Today is " + day;
//Result//
/*
Today is Tuesday
*/

//The default Keyword//
let text5;
switch (new Date().getDay()) {
    case 6: text = "Today is Saturday";
    break;
    case 0: text = "Today is Sunday";
    break;
    default: text = "Looking forward to the Weekend";
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
Looking forward to the Weekend
*/
//The default Keyword(switch block)//
let text6;
switch (new Date().getDate()) {
    default: text = "Looking forward to the Weekend";
    break;
    case 6: text = "Today is Saturday";
    break;
    case 0: text = "Today is Sunday";
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
Looking forward to the Weekend
*/

//Common Code Blocks//
let tex7;
switch (new Date().getDay()) {
    case 4: 
    case 5: text = "Soon it is Weekend";
    break;
    case 0:
    case 6: text = "It is Weekend";
    break;
    default: text = "Looking forward to the Weekend"
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
Looking forward to the Weekend
*/

//Strict Comparison//
let a = "0";
switch (a) {
    case 0: text ="Off";
    break;
    case 1: text = "On";
    break;
    default: text = "No value found";
}
document.getElementById("demo").innerHTML = text;
//Result//
/*
No value found
*/

//JavaScript Booleans//
//The Boolean Data Type//
let b = 10;
document.getElementById("demo").innerHTML = (x == 8 );
//Result//
/*
fasle
*/
let c = 10;
document.getElementById("demo").innerHTML = (x != 8 );
//Result//
/*
true
*/

//Use Case: if .. else//
const hour1 = new Date().getHours();
let greeting2;
if (hour < 18) {
    greeting = "Good day!";
} else {
    greeting = "Good evening!";
}
document.getElementById("demo").innerHTML = greeting;
//Result//
/*
Good day!
*/

//Loops//
let text7 = "";
let d = 1;
while (i < 10) {
    text += d;
    i++;
}
document.getElementById("demo").innerHTML = text7;
//Result//
123456789

//The Boolean() Function//
document.getElementById("demo").innerHTML = Boolean(10 > 9);
//Result//
/*
true
*/
//The Boolean() Function shorthand//
document.getElementById("demo").innerHTML = (10 > 9);
//Result//
/*
true
*/

//Everything With a "Value" is True//
document.getElementById("demo").innerHTML =
"100 is " + Boolean(100) + "<br>" +
"3.14 is " + Boolean(3.14) + "<br>" +
"-15 is " + Boolean(-15) + "<br>" +
'"Hello" is ' + Boolean("Hello") + "<br>" +
"'false' is " + Boolean('false') + "<br>" +
"(1 + 7 + 3.14) is " + Boolean(1 + 7 + 3.14)  + "<br>" +
"[ ] is  " + Boolean([ ])  + "<br>" +
"{ } is  " + Boolean({ });
//Result//
/*
100 is true
3.14 is true
-15 is true
"Hello" is true
'false' is true
(1 + 7 + 3.14) is true
[ ] is true
{ } is true
*/

//Everything Without a "Value" is False//
let e = 0;
document.getElementById("demo").innerHTML = Boolean(e);
//Result//
/*
false
*/
//value of -0 (minus zero) is false//
let f = -0;
document.getElementById("demo").innerHTML = Boolean(f);
//Result//
/*
false
*/
//value of "" (empty string) is false//
let g = "";
document.getElementById("demo").innerHTML = Boolean("");
//Result//
/*
false
*/
//value of undefined is false//
let h;
document.getElementById("demo").innerHTML = Boolean(h);
//Result//
/*
false
*/
//value of null is false//
let i = null;
document.getElementById("demo").innerHTML = Boolean(i);
//Result//
/*
false
*/
//value of false is (you guessed it) false//
let j = false;
document.getElementById("demo").innerHTML = Boolean(j);
//Result//
/*
false
*/
//value of NaN is false//
let k = 10 / "Hello";
document.getElementById("demo").innerHTML = Boolean(k);
//Result//
/*
false
*/

//JavaScript Booleans as Objects//
let l = false; // l is a boolean
let m = new Boolean(false); // m is an object
document.getElementById("demo").innerHTML = typeof l + "<br>" + typeof m;
//Result//
/*
boolean
object
*/

//JavaScript Logical Operators//
//JavaScript Logical AND//
let n = 6;
let o = 3;
document.getElementById("demo").innerHTMl = 
(n < 20 && o > 1) + "<br>" + (n <10 && o < 1);
//Result//  
/*
true
false
*/

//JavaScript Logical OR//
let p = 6;
let q = -3;
let r = (x > 0 || q > 0);
document.getElementById("demo").innerHTML = r;
//Result//
/*
true
*/

//JavaScript Logical NOT//
document.getElementById("demo").innerHTML = (5 == 8);
document.getElementById("demo").innerHTML = !(5 == 8);
//Result//
/*
false
true
*/

//The Nullish Coalescing Operator (??)//
let name = null;
let text8 = "missing";
let result = name ?? text;
document.getElementById("demo").innerHTML = "The name is " + result;
//Result//
/*
The name is missing
*/
