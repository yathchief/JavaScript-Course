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
let text9 = "";
let j = 0;
while (i < 10) {text += "The number is " + i +"<br>"; i++}
document.getElementById("demo").innerHTMl = text9;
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
let text10 = "";
let k = 0;
do {text += "<br>The number is " + i; i++;} while (i < 10);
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

//Comparing For and While//
const cars4 = ["Audi", "BMW", "Camero", "Dodge"];
let i = 0;
let text11 = "";
for (;cars4[i];) {text += cars[i] + "<br>"; i++;}
document.getElementById('demo').innerHTML = text11;
//Result//
/*
Audi
BMW
Camero
Dodge
*/

//JavaScript Break//
//Break in Loops//
let text12 = "";
for (let i = 0; i < 10; i ++) {if (i == 3) { break;} text += "The number is " + i + "<br>";}
document.getElementById("demo").innerHTML = text12;
//Result//
/*
The number is 0
The number is 1
The number is 2
*/

//Break in a Switch//
let day;
switch (new Date().getDay()) {
    case 0: day = "Sunday";
    break;
    case 1: day = "Monday";
    break;
    case 2: day = "Tueday";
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
Today is Wednesday
*/

//JavaScript Labels//
labelname: statement; // identifier
labelname: { } // block of code
//Labeled Break//
//Break to loop1//
let text13 = "";
loop1: for (let j = 1; j < 5; j++) {
  loop2: for (let i = 1; i < 5; i++) {
    if (i === 3) { break loop1; }
    text += i + "<br>";
  }
}
document.getElementById("demo").innerHTML = text13;
//Result//
1
2
//Break to loop2//
let text14 = "";
loop1: for (let j = 1; j < 5; j++) {
  loop2: for (let i = 1; i < 5; i++) {
    if (i === 3) { break loop2; }
    text += i + "<br>";
  }
}
document.getElementById("demo").innerHTML = text14;
//Result//
1
2
1
2
1
2
1
2
//Break out of the block after the second car/
const cars5 = ["BMW", "Volvo", "Saab", "Ford"];
let text15 = "";
list: {
  text += cars[0] + "<br>"; 
  text += cars[1] + "<br>"; 
  break list;
  text += cars[2] + "<br>"; 
  text += cars[3] + "<br>"; 
}
document.getElementById("demo").innerHTML = text15;
//Result//
/*
BMW
Volvo
*/

//JavaScript Continue//
//The Continue Statement//
let text16 = "";
for (let i = 1; i < 10; i++) {
  if (i === 3) { continue; }
  text += i*10 + "<br>";
}
document.getElementById("demo").innerHTML = text16;
//Result//
10
20
40
50
60
70
80
90

//Continue to Labelname//
//Continue to loop1//
let text17 = "";
loop1: for (let j = 1; j < 5; j++) {
  loop2: for (let i = 1; i < 5; i++)
  {
    if (i === 3) { continue loop1; }
    text += i + "<br>";
  }
}
document.getElementById("demo").innerHTML = text;
//Result//
1
2
1
2
1
2
1
2
//Continue to loop2//
let text18 = "";

loop1: for (let j = 1; j < 5; j++) {
  loop2: for (let i = 1; i < 5; i++) {
    if (i === 3) { continue loop2; }
    text += i + "<br>";
  }
}
document.getElementById("demo").innerHTML = text;
//Result//
1
2
4
1
2
4
1
2
4
1
2
4

//JavaScript Control Flow//
//Default Flow//
let l = 10;
let m = 20;
let n = l + m;
document.getElementById("demo").innerHTML = "The value of n is " + n;
//Resutlt//
/*
The value of n is 30
*/

//Conditional Control Flow//
let age = 18;
let text19 = "Unknown"
if (age >= 18) {
  text = "Adult";
} else {
  text = "Minor";
}
document.getElementById("demo").innerHTML = "The group is " + text19;
//Result//
/*
The group is Adult
*/

//Loops (Repetition Control Flow)//
let text20 = "";
for (let i = 0; i < 5; i++) {
  text += "The number is " + i + "<br>";
}
document.getElementById("demo").innerHTML = text20;
//Result//
/*
The number is 0
The number is 1
The number is 2
The number is 3
The number is 4
*/

//Jump Statements//
let text21 = "";
for (let i =0; i < 10; i++) {
  if (i === 3) { break;}
  text += "The number is " + i + "<br>";
}
document.getElementById("demo").innerHTML = text21;
//Result//
/*
The number is 0
The number is 1
The number is 2
*/

//Function Flow//
function myFunction(p1, p2) {
  return p1 * p2;
}
let result = myFunction(4, 3);
document.getElementById("demo").innerHTML = "The result is " + result;
//Result//
/*
The result is: 12
*/