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
