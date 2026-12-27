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
let part = text21.slice(7,13);
document.getElementById("demo").innerHTMl = part;
//Result//
/*
Banana
*/
//The slice() Method//
let text22 = "Apple, Banana, Cherry";
let part1 = text22.slice(7)
document.getElementById("demo").innerHTML = part1;
//Result//
/*
Banana
Cherry
*/
//The slice(-) Method//
let text23 = "Apple, Banana, Cherry";
let part2 = text23.slice(-12)
document.getElementById("demo").innerHTML = part2;
//Result//
/*
Banana
Cherry
*/
//The slice(-,-) Method//
let text24 = "Apple, Banana, Cherry";
let part3 = text24.slice(-12)
document.getElementById("demo").innerHTML = part3;
//Result//
/*
Banana
*/

//JavaScript String substring()//
let str = "Apple, Banana, Cherry";
document.getElementById("demo").innerHTML = str.substring(7,13);
//Result//
/*
Banana
*/

//JavaScript String substr()//
let str1 = "Apple, Banana, Kiwi";
document.getElementById("demo").innerHTML = str1.substr(7,6);
//Result//
/*
Banana
*/

//JavaScript String toUpperCase()// (Use with html)
/*
<button onclick="myFunction()">Try it</button>
<p id="demo">Hello World!</p>
*/
function myFuntion () {
  let text25 = document.getElementById("demo").innerHTML;
  document.getElementById("demo").innerHTML = text25.toUpperCase();
}
//Result//
/*
HELLO WORLD!
*/

//JavaScript String toLowerCase()// (Use with html)
/*
<button onclick="myFunction()">Try it</button>
<p id="demo">Hello World!</p>
*/
function myFunction() {
  let text26 = document.getElementById("demo").innerHTML;
  document.getElementById("demo").innerHTML = text26.toLowerCase();
}
//Result//
/*
hello world!
*/

//JavaScript String isWellFormed()(True)// (Use with html)
/*
<p>isWellFormed() returns true if a string is well formed.</p>
<p id="demo"></p>
*/
let text27 = "Hello world!";
let result = text27.isWellFormed();
document.getElementById("demo").innerHTML = result;
//Result//
/*
isWellFormed() returns true if a string is well formed.
true
*/
//JavaScript String isWellFormed()(False)// (Use with html)
/*
<p>isWellFormed() returns true if a string is well formed.</p>
<p id="demo"></p>
*/
let text28 = "Hello world \uD800";
let result1 = text28.isWellFormed();
document.getElementById("demo").innerHTML = result;
//Result//
/*
isWellFormed() returns true if a string is well formed.
false
*/
//JavaScript String isWellFormed()(character U+FFFD)// (Use with html)
/*
<p>toWellFormed() returns a new string where all "lone surrogates" are replaced with the Unicode replacement character U+FFFD.</p>
<p id="demo"></p>
*/
let text29 = "Hello world \uD800";
let result2 = text29.toWellFormed();
document.getElementById("demo").innerHTML = result;
//Result//
/*
toWellFormed() returns a new string where all "lone surrogates" are replaced with the Unicode replacement character U+FFFD.
Hello world �
*/

//JavaScript String trim()//
let text30 = "     Hello World!     ";
let text31 = text30.trim();
document.getElementById("demo").innerHTML =
"Length text30 = " + text30.length + "<br>Length text31 = " + text31.length;
//Result//
/*
Length text30 = 22
Length text31 = 12
*/

//JavaScript String trimStart()//
let text32 = "     Hello World!     ";
let text33 = text32.trimStart();
document.getElementById("demo").innerHTML =
"Length text32 = " + text32.length + "<br>Length text33 = " + text33.length;
//Result//
/*
Length text32 = 22
Length text33 = 17
*/

//JavaScript String trimEnd()//
let text34 = "     Hello World!     ";
let text35 = text34.trimEnd();
document.getElementById("demo").innerHTML =
"Length text34 = " + text34.length + "<br>Length text35 = " + text35.length;
//Result//
/*
Length text34 = 22
Length text35 = 17
*/

//JavaScript String padStart()(Pad a string with "0" until it reaches the length 4)// (Use with html)
/*
<p>The padStart() method pads a string from the start.</p>
<p>It pads the string with another string (multiple times) until it reaches a given length.</p>
<p id="demo"></p>
*/
let text36 = "5";
text36 = text36.padStart(4,"0");
document.getElementById("demo").innerHTML = text;
//Result//
/*
The padStart() method pads a string from the start.
It pads the string with another string (multiple times) until it reaches a given length.
0005
*/
//JavaScript String padStart()(Pad a string with "x" until it reaches the length 4)// (Use with html)
/*
<p>The padStart() method pads a string from the start.</p>
<p>It pads the string with another string (multiple times) until it reaches a given length.</p>
<p id="demo"></p>
*/
let text37 = "5";
document.getElementById("demo").innerHTML = text37.padStart(4,"x");
//Result//
/*
The padStart() method pads a string from the start.
It pads the string with another string (multiple times) until it reaches a given length.
xxx5
*/

//JavaScript String padEnd()// (Use with html)
/*
<p>The padEnd() method pads a string at the end.</p>
<p>It pads the string with another string (multiple times) until it reaches a given length.</p>
<p id="demo"></p>
*/
let text38 = "5";
text38 = text38.padEnd(4,"0");
document.getElementById("demo").innerHTML = text38;
//Result//
/*
The padEnd() method pads a string at the end.
It pads the string with another string (multiple times) until it reaches a given length.
5000
*/
//JavaScript String padEnd() (Pad a string with "x")// (Use with html)
/*
<p>The padEnd() method pads a string at the end.</p>
<p>It pads the string with another string (multiple times) until it reaches a given length.</p>
<p id="demo"></p>
*/
let text39 = "5";
document.getElementById("demo").innerHTML = text39.padEnd(4,"x");
//Result//
/*
The padEnd() method pads a string at the end.
It pads the string with another string (multiple times) until it reaches a given length.
5xxx
*/
//JavaScript String padEnd() (numb.toString())// (Use with html)
/*
<p>The padEnd() method pads a string at the end.</p>
<p>It pads the string with another string (multiple times) until it reaches a given length.</p>
<p id="demo"></p>
*/
let numb = 5;
let text40 = numb.toString();
document.getElementById("demo").innerHTML = text40.padEnd(4,"x");
//Result//
/*
The padEnd() method pads a string at the end.
It pads the string with another string (multiple times) until it reaches a given length.
5xxx
*/

//JavaScript String repeat()//
let text41 = "Hello world!";
let result3 = text.repeat(2);
document.getElementById("demo").innerHTML = result;
//Result//
/*
Hello world!Hello world!
*/

//Replacing String Content// (Use with html)
/*
<p>Replace "Microsoft" with "Google" in the paragraph below:</p>
<button onclick="myFunction()">Try it</button>
<p id="demo">Please visit Microsoft!</p>
*/
function myFuntion () {
  let text42 = document.getElementById("demo").innerHTML;
  document.getElementById("demo").innerHTML =
  text42.replace("Microsoft","Google");
}

//JavaScript String ReplaceAll()//
let text43 = "I love cats. Cats are very easy to love. Cats are very popular."
text43 = text43.replaceAll("Cat","Dog");
text43 = text43.replaceAll("cats","dogs");
document.getElementById("demo").innerHTML = text43;
//Result//
/*
I love dogs. Dogs are very easy to love. Dogs are very popular.
*/
//JavaScript String ReplaceAll() (/Cats/g)//
let text44 = "I love cats. Cats are very easy to love. Cats are very popular";
text44 = text44.replaceAll(/Cats/g,"Dogs");
text44 = text44.replaceAll(/cats/g,"dogs");
document.getElementById("demo").innerHTML = text44;
//Result//
/*
I love dogs. Dogs are very easy to love. Dogs are very popular
*/

//JavaScript String split("")//
let text45 = "Hi fox!";
const myArr = text.split("");
document.getElementById("demo").innerHTML = JSON.stringify(myArr);
//Result//
/*
["H","i"," ","f","o","x","!"]
*/
//JavaScript String split(" ")//
let text46 = "The quick brown fox.";
const myArr1 = text46.split(" ");
document.getElementById("demo").innerHTML = JSON.stringify(myArr1);
//Result//
/*
["The","quick","brown","fox."]
*/
//JavaScript String split()//
let text47 = "The quick brown fox.";
const myArr2 = text47.split();

document.getElementById("demo").innerHTML = JSON.stringify(myArr2);
//Result//
/*
["The quick brown fox."]
*/
//JavaScript String split() (Family emoji)//
const text48 = "👨‍👩‍👧‍👦";
const myArr3 = [...text48];
document.getElementById("demo").innerHTML = JSON.stringify(myArr3);
//Result//
/*
["👨","‍","👩","‍","👧","‍","👦"]
*/
//JavaScript String split() (Family emoji keeps them together)//
const text49 = "👨‍👩‍👧‍👦";
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const myArr4 = Array.from(segmenter.segment(text49)).map(s => s.segment);
document.getElementById("demo").innerHTML = JSON.stringify(myArr4);
//Result//
/*
["👨‍👩‍👧‍👦"]
*/

//JavaScript String Search//
//JavaScript String indexOf()//
let text50 = "Please locate where 'locate occurs!";
let index = text50.indexOf("locate");
document.getElementById("demo").innerHTML= index;
//Result//
7

//JavaScript String lastIndexOf()//
let text51 = "Please locate where 'locate' occurs!";
let index1 = text51.lastIndexOf("locate");
document.getElementById('demo').innerHTMl = index1;
//Result//
21
//text is not found//
let text52 = "Please locate where 'locate' occurs!";
let index2 = text52.indexOf("Adam");
document.getElementById("demo").innerHTML = index2;
//Result//
-1
let text53 = "Please locate where 'locate' occurs!";
let index3 = text53.indexOf("locate",15);
document.getElementById("demo").innerHTML = index3;
//Result//
21

//JavaScript String search()//
let text54 = "Please locate where 'locate' occurs!";
let index4 = text54.search("locate");
document.getElementById("demo").innerHTML = index4;
//Result//
7
let text55 = "Please locate where 'locate' occurs!";
let index5 = text55.search(/locate/);
document.getElementById("demo").innerHTML = index5;
//Result//
7

//JavaScript String match()//
let text56 = "The rain in Spain stays mainly in the plain";
const myArr5 = text56.match("ain");
document.getElementById("demo").innerHTML = myArr5.length + " " + myArr5;
//Result//
/*
1 ain
*/
let text57 = "The rain in Spain stays mianly in the plain";
const myArr6 = text58.match(/anin/);
document.getElementById("demo").innerHTML = myArr6.length + " " + myArr6;
//Result//
/*
1 ain
*/
let text58 = "The rain in Spain stays mainly in the plain";
const myArr7 = text58.match(/ain/g);
document.getElementById("demo").innerHTML = myArr7.length + " " + myArr7;
/*
3 ain,ain,ain
*/
let text59 = "The rain in Spain stays mainlt in the plain";
const myArr8 = text59.match(/ain/gi);
document.getElementById("demo").innerHTML = myArr8.length + " " + myArr8;
//Result//
/*
4 ain,AIN,ain,ain
*/

//JavaScript String matchAll()//
let text60 = "I love cats. Cats are very easy to love. Cats are very popular."
const iterator = text60.match("Cats");
document.getElementById("demo").innerHTML = Array.from(iterator);
//Result//
/*
Cats,Cats
*/
let text61 = "I love cats. Cats are very easy to love. Cats are very popular."
const iterator1 = text.matchAll(/Cats/g);
document.getElementById("demo").innerHTML = Array.from(iterator1);
//Result//
/*
Cats,Cats
*/
let text62 = "I love cats. Cats are very easy to love. Cats are very popular."
const iterator2 = text.matchAll(/Cats/gi);
document.getElementById("demo").innerHTML = Array.from(iterator2);
//Result//
/*
cats,Cats,Cats
*/

//JavaScript String includes()//
let text63 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text63.includes("world");
//Result//
/*
true
*/
let text64 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text.includes("world",12);
//Result//
/*
false
*/

//JavaScript String startsWith()//(True)
let text65 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text65.startsWith("Hello");
//Result//
/*
true
*/
let text66 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTMl = text66.startsWith("world", 6);
//Result//
/*
true
*/
//JavaScript String startsWith()//(Falase)
let text67 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text67.startsWith("world");
//Result*/
/*
false
*/
let text68 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text68.startsWith("world", 5);
//Result//
/*
fasle
*/

//JavaScript String endsWith()//
let text69 = "john Doe";
document.getElementById("demo").innerHTML = text69.endsWith("Doe");
/*
true
*/

let text70 = "Hello world, welcome to the universe.";
document.getElementById("demo").innerHTML = text.endsWith("world", 11);
//Result//
/*
true
*/

//JavaScript String Reference//
//Complete String Reference//
/*
Name	Description
at()	Returns an indexed character from a string
charAt()	Returns the character at a specified index (position)
charCodeAt()	Returns the Unicode of the character at a specified index
codePointAt()	Returns the Unicode value at an index (position) in a string
concat()	Returns two or more joined strings
constructor	Returns the string's constructor function
endsWith()	Returns if a string ends with a specified value
fromCharCode()	Returns Unicode values as characters
includes()	Returns if a string contains a specified value
indexOf()	Returns the index (position) of the first occurrence of a value in a string
isWellFormed()	Returns true if a string is well formed
lastIndexOf()	Returns the index (position) of the last occurrence of a value in a string
length	Returns the length of a string
localeCompare()	Compares two strings in the current locale
match()	Searches a string for a value, or a regular expression, and returns the matches
matchAll()	Searches a string for a value, or a regular expression, and returns the matches
padEnd()	Pads a string at the end
padStart()	Pads a string from the start
prototype	Allows you to add properties and methods to an object
repeat()	Returns a new string with a number of copies of a string
replace()	Searches a string for a pattern, and returns a string where the first match is replaced
replaceAll()	Searches a string for a pattern and returns a new string where all matches are replaced
search()	Searches a string for a value, or regular expression, and returns the index (position) of the match
slice()	Extracts a part of a string and returns a new string
split()	Splits a string into an array of substrings
startsWith()	Checks whether a string begins with specified characters
substr()	Deprecated. Use substring() or slice() instead.
substring()	Extracts characters from a string, between two specified indices (positions)
toLocaleLowerCase()	Returns a string converted to lowercase letters, using the host's locale
toLocaleUpperCase()	Returns a string converted to uppercase letters, using the host's locale
toLowerCase()	Returns a string converted to lowercase letters
toString()	Returns a string or a string object as a string
toUpperCase()	Returns a string converted to uppercase letters
toWellFormed()	Returns a string where "lone surrogates" are replaced with the Unicode replacement character
trim()	Returns a string with removed whitespaces
trimEnd()	Returns a string with removed whitespaces from the end
trimStart()	Returns a string with removed whitespaces from the start
valueOf()	Returns the primitive value of a string or a string object
*/

//String HTML Wrapper Methods//
/*
Method	Description
anchor()	Displays a string as an anchor
big()	Displays a string using a big font
blink()	Displays a blinking string
bold()	Displays a string in bold
fixed()	Displays a string using a fixed-pitch font
fontcolor()	Displays a string using a specified color
fontsize()	Displays a string using a specified size
italics()	Displays a string in italic
link()	Displays a string as a hyperlink
small()	Displays a string using a small font
strike()	Displays a string with a strikethrough
sub()	Displays a string as subscript text
sup()	Displays a string as superscript text
*/