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
