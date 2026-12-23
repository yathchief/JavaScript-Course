//JavaScript Strings//
//Using Quotes//
let text = "Adam Dam";
document.getElementById("demo").innerHTML = text;
//Result//
/*
Adam Dam
*/
let carName1 = "Volvo XC60"; // Double quotes
let carName2 = 'Volvo XC60'; // Single quotes
document.getElementById("demo").innerHTML =
carName1 + " " + carName2; 
//Resutlt//
/*
Toyota corolla Toyota corolla
*/

//Quotes Inside Quotes//
let answer1 = "It's alright";
let answer2 = "He is called 'Adam'";
let answer3 = 'He is called "Brian"';
document.getElementById("demo").innerHTML =
answer1 + "<br>" + answer2 + "<br>" + answer3; 
//Result//
/*
It's alright
He is called 'Adam'
He is called "Brian"
*/

//Template Strings//
let text1 = `He's often called "Adam"`;
document.getElementById("demo").innerHTML = text1;
//Result//
/*
He's often called "Adam"
*/

//String Length//
let text2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
document.getElementById("demo").innerHTML = text.length;
//Resu;t//
26

//Escape Characters//
//\" inserts a double quote in a string//
let text3 = "We are the so-called \"Vikings\" from the north.";
document.getElementById("demo").innerHTML = text3;
//Result//
/*
We are the so-called "Vikings" from the north.
*/
//\' inserts a single quote in a string//
let text4 = 'It\'s alright.';
document.getElementById("demo").innerHTML = text4;
//Result//
/*
It's alright.
*/
//\\ inserts a backslash in a string//
let text5 = "The character \\ is called backslash.";
document.getElementById("demo").innerHTML = text5; 
//Result//
/*
The character \ is called backslash.
*/

//Breaking Long Lines//
document.getElementById("demo").innerHTML = "Hello Adam!";
//Result//
/*
Hello Adam!
*/
//string is by using string addition//
document.getElementById("demo").innerHTML = "Hello " + "Adam!";
//Result//
/*
Hello Adam!
*/

//Template Strings//
