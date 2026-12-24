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
let text6 = `The quick brown fox jumps over the lazy dog`;
document.getElementById("demo").innerHTML = text6;
//Result//
/*
The quick brown fox jumps over then dog
*/

//JavaScript Strings as Objects//
let a = "Adam"; // x is a string
let b = new String("Dam"); // x is a object
document.getElementById("demo").innerHTML = a + "<br>" + typeof b;
//Result//
/*
string 
object
*/
//using the == operator//
let c = "Adam";
let d = new String("Dam");
document.getElementById("demo").innerHTML = (c==d);
//Result//
/*
true
*/
//using the === operator//
let e = "John";        // x is a string
let f = new String("John");  // y is an object
document.getElementById("demo").innerHTML = (e===f);
//Result//
/*
false
*/

//JavaScript String Templates//
//Back-Ticks Syntax//
let text7 = `Hello world!`;
document.getElementById("demo").innerHTML = text7;
//Result//
/*
Hello world!
*/

//Quotes Inside Strings//
let text8 = `He's often called "Adam"`;
document.getElementById("demo").innerHTML = text8;
//Result//
/*
He's often called "Adam"
*/

//Multiline Strings//
let text9 = `The quick brown foxjumps over the lazy dog`;
document.getElementById("demo").innerHTML = text9;
//Result//
/*
The quick brown fox jumps over the lazy dog
*/

//Interpolation//
let firstname = "Adam";
let lastname = "Dam";
let text10 = `Welcome ${firstname}, ${lastname}!`;
document.getElementById("demo").innerHTML = text10;
//Result//
/*
Welcome Adam, Dam!
*/

//Expression Substitution//
let price = 10;
let VAT = 0.25;
let total = `Total: ${(price * (1 + VAT)).toFixed(2)}`;
document.getElementById("demo").innerHTML = total;
//Result//
/*
Total: 12.50
*/

//HTML Templates//
let header = "Tamplate Strings";
let tags = ["template strings", "javascript", "es6"];
let html = `<h2>${header}</h2>`;
for (const x of tags) {
    html += `<li>${x}</li>`;
}
html += `</ul>`;
document.getElementById("demo").innerHTML = html;
//Result//
/*
. template strings
. javascript
. es6
*/

//JavaScript String Methods//
//JavaScript String Length//
let text11 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
document.getElementById("demo").innerHTML = text.length;
//Result//
26

//JavaScript String charAt()//
var text12 = "HELLO WORLD";
document.getElementById("demo").innerHTML = text.charAt(0);
//Result//
/*
H
*/

//JavaScript String charCodeAt()//
let text13 = "HELLO WORLD";
document.getElementById("demo").innerHTML = text.charCodeAt(0);
//Result//
72

//JavaScript codePointAt()//
let text14 = "HELLO WORLD";
let code = text.codePointAt(0);
document.getElementById("demo").innerHTML = code;
//Result//
72

//JavaScript String at()//
const name = "HELLO WORLD";
let letter = name.at(2); //The at() Method
document.getElementById("demo").innerHTML = letter;
//Result//
/*
L
*/
const name1 = "HELLO WORLD";
let letter1 = name[2]; //Bracket Notation
document.getElementById("demo").innerHTML = letter1;
//Result//
/*
L
*/
const name2 = "HELLO WORLD";
let letter2 = name.at(-5); //The at() Method
document.getElementById("demo").innerHTML = letter2;
//Result//
/*
W
*/
const name3 = "HELLO WORLD";
let letter3 = name.charAt(name.length-5); //The CharAt() Method
document.getElementById("demo").innerHTML = letter3;
//Result//
/*
W
*/
let text15 = "HELLO WORLD";
document.getElementById("demo").innerHTML = text15[0]; //Property access on strings
//Result//
/*
H
*/
//(Sloppy Mode)//
let text16 = "HELLO WORLD";
try {
  text16[0] = "A"; // Try to change the first letter to "A"
} catch(err) {
  text16 = err.message
}     
document.getElementById("demo").innerHTML = text16; //Property access on strings are read only
//Result//
/*
HELLO WORLD
*/
//(Strict Mode)//
"use strict";
let text17 = "HELLO WORLD";
try {
  text17[0] = "A";
} catch(err) {
  text17 = err.message
}     
document.getElementById("demo").innerHTML = text17;
//Result//
/*
Cannot assign to read only property '0' of string 'HELLO WORLD'
*/

//JavaScript String concat()//
let text18 = "Hello";
let text19 = "World!";
let text20 = text18.concat(" ",text19);
document.getElementById("demo").innerHTML = text20;
//Result//
/*
Hello Worl!
*/

//JavaScript String slice()//
let text21 = "Apple, Banana, Cherry";
let part = text.slice(7,13);
document.getElementById("demo").innerHTMl = part;
//Result//
/*
Banana
*/
