//JavaScript Keywords//
/*
Keyword----------Description
var         	Declares a variable
let         	Declares a block variable
const	        Declares a block constant
if	            Marks a block of statements to be executed on a condition
switch	        Marks a block of statements to be executed in different cases
for         	Marks a block of statements to be executed in a loop
function    	Declares a function
return	        Exits a function
try	            Implements error handling to a block of statements
*/
//JavaScript Syntax//
// How to Declare Variables:
let x = 10;
let y = 20;
// How to COmpute values:
let z = x + y;

//JavaScript Literals//
<script>
document.getElementById("demo").innerHTML = 10.50;
</script>

// String are text, written within double or single quotes//
/*
<script>
document.getElementById("demo").innerHTML = 'John Doe';
</script>
*/

//JavaScript Keywords//
/*
<script>
let x = 5;
const fname = "John";
document.getElementById("demo").innerHTML = fname + " is " + x + " years old.";
</script>
*/

//JavaScript Variables//
/*
<script>
let x;
x = 6;
document.getElementById("demo").innerHTML = "The value of x is " + x;
</script>
*/

//JavaScript Operators//
/*
<script>
let x = 5;
let y = 6;
let sum = x + y;
document.getElementById("demo").innerHTML = "The sum is " + sum;
</script>
*/

//JavaScript uses arithmetic operators ( + - * / ) to compute values//
/*<script>
document.getElementById("demo").innerHTML = 5 * 10;
</script>
*/

//JavaScript Expressions//
/*
<script>
document.getElementById("demo").innerHTML = (5 + 6) * 10;
</script>
*/
//Expressions can also contian variable//
/*<script>
var x;
x = 5;
document.getElementById("demo").innerHTML = x * 10;
</script>
*/
//"John" + " " + "Doe", evaluates to "John Doe"//
/*
<script>
document.getElementById("demo").innerHTML = "John" + " "  + "Doe";
</script>
*/

//JavaScript is Case Sensitive//
/*
<script>
let lastName = "Doe";
let lastname = "Peterson";
document.getElementById("demo").innerHTML = lastName;
</script>
*/

//JavaScript Statements//
/*
<script>
let x, y, z;  // Statement 1
x = 5;        // Statement 2
y = 6;        // Statement 3
z = x + y;    // Statement 4
document.getElementById("demo").innerHTML = "The value of z is " + z;  
</script>
*/
document.getElementById("demo").innerHTML = "Hello Dolly.";

//Semicolons ;//
/*
<script>
let a, b, c;
a = 5;
b = 6;
c = a + b;
document.getElementById("demo1").innerHTML = c;
</script>
*/
// separated by semicolons, multiple statements on one line//
/*
<script>
let a, b, c;
a = 5; b = 6; c = a + b;
document.getElementById("demo1").innerHTML = c;
</script>
*/

//JavaScript White Space//
/*
let person = "Hege";
let person="Hege";
*/
//spaces around operators ( = + - * / )
/*
let x = y + z;
*/

//JavaScript Line Length and Line Breaks//
document.getElementById("demo").innerHTML =
"Hello Dolly!";

//JavaScript Code Blocks//
function myFunction() {
  document.getElementById("demo1").innerHTML = "Hello Dolly!";
  document.getElementById("demo2").innerHTML = "How are you?";
}