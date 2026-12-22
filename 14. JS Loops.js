//JavaScript Loops//
const cars = ["BMW", "Toyota", "Kia", "Ford", "Audi"];
let text = "";
for (let i = 0; i < cars.length; i++) {text += cars[i] + "<br";}
document.etElementById("demo").innerHTML = text;
//Result//
/*
BMW
Toyota
Kia
Ford
Audi
*/

//The For Loop//
let text2 = "";
for (let i = 0; i < 5; i++) {text += "The number is " + i + "<br";}
document.getElementById("demo").innerHTML = text2;
//Result//
/*
The number is 0
The number is 1
The number is 2
The number is 3
The number is 4
*/

//Loop Scope//
let a = 1;
for (i = 0; i < 10; i++){ }
document.getElementById("demo").innerHTML = a;
//Result//
10
let b = 50;
for (let i = 0; i < 10; i++) { } 
document.getElementById("demo").innerHTML = b;
//Result//
50

//The While Loop//
let text3 = "";
let c = 0;
while (i < 10) {"The number is " + i + "<br>"; i++}
document.getElementById("demo").innerHTML = text;
//Result//
/*
The number is 0
The number is 1
The number is 2
The number is 3
The number is 4
The number is 5
The number is 6
The number is 7
The number is 8
The number is 9
*/

//The Do While Loop//
let text4 = ""
let d = 0;
do {text += "<br>The number is " + i; i++;} while (i < 10);
document.getElementById("demo").innerHTML = text4;
//Result//
/*
The number is 0
The number is 1
The number is 2
The number is 3
The number is 4
The number is 5
The number is 6
The number is 7
The number is 8
The number is 9
*/

//JavaScript For Loop//
//The For Loop//
let text5 = "";
for (let i = 0; i < 5; i++) {text += "The number is " + i + "<br>";}
document.getElementById("demo").innerHTML = text5;
//Result//
/*
The number is 0
The number is 1
The number is 2
The number is 3
The number is 4
*/
const cars1 = ["Audi", "BMW", "Toyota", "Ford"];
let len = cars1.length;
let e = 2;
let text6 = "";
for (; i < len; i++) {text += cars1[i] + "<br>";}
document.getElementById("demo").innerHTML = text6;
//Result//
/*
Toyota
Ford
*/
//How to use exp 1///
const cars2 = ["Audi", "BMW", "Toyota", "Ford"];
let len2 = cars2.lemgth;
let f = 2;
let text7 = "";
for (; i < len2; i++) {text += cars2[i] + "<br>"}
document.getElementById("demo").innerHTMl = text7;
//Result//
/*
Toyota
Ford
*/
//How to use exp 2//
/*
exp 2 is used to evaluate the condition of the initial variable (i < len).
exp 2 is also optional.
If exp 2 returns false, the loop will end.
*/
//How to use exp 3//
const cars3 = ["Audi", "BMW", "Toyota", "Ford"];
let len3 = cars3.length;
let g = 0;
let text8 = "";
for (; i < len3;) {text += cars3[i] + "<br>";}
document.getElementById("demo").innerHTML = text;
//Result//
/*
Audi
BMW
Toyota
Ford
*/

//Loop Scope//
var h = 5;
for (var i = 0; i < 10; i++) { }
document.getElementById("demo").innerHTMl = h;
//Result//
10
//Using let in a loop//
let i = 5;

for (let i = 0; i < 10; i++) { }
document.getElementById("demo").innerHTML = i;
//Result//
5

//JavaScript While Loops//
//The While Loop//
