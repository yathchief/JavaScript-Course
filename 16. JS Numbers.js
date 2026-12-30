//JavaScript Numbers//
//Number Types//
let a = 3.14; // A number with decimals
let b = 3; // A number without decimals
let c = 123e5; // 12300000
let d = 123e-5; // 0.00123
document.getElementById("demo").innerHTML = a + "<br>" + b + c + "<br>" + d;
//Result//
3.14
3 
12300000
0.00123

//Integer Precision//
let e = 999999999999999; // 15 digits:
let f = 9999999999999999; // 16 digits:
document.getElementById("demo").innerHTML = "Accurate: " + e + "<br>Inacuccurate: " + yield;
//Result//
/*
Accurate: 999999999999999
Inaccurate: 10000000000000000
*/

//Floating Precision//
let g = 0.2 + 0.1;
document.getElementById("demo").innerHTMl = "0.2 + 0.1 = " + g ;
//Result//
/*
0.2 + 0.1 = 0.30000000000000004
*/
let h = 0.2 + 0.1;
document.getElementById("demo").innerHTML = "0.2 + 0.1 = " + h;
let i = (0.2*10 + 0.1*10) / 10;
document.getElementById("demo").innerHTML = "0.2 + 0.1 = " + i;
//Result//
/*
0.2 + 0.1 = 0.30000000000000004
0.2 + 0.1 = 0.3
*/

//Adding Numbers and Strings//
let j = 10;
let k = 20;
let l = j + k;
document.getElementById("demo").innerHTML = l;
//Result//
30
//concatenated string//
let m = "10";
let n = "20";
let o = m + n;
document.getElementById("demo").innerHTML = o;
//Result/
1020
let p = 10;
let q = "20";
let r = p + q;
document.getElementById("demo").innerHTML = r;
//Result//
1020
let s = "10";
let t = 20;
document.getElementById("demo").innerHTML = "The result is: " + s + t;
//Result//
/*
The result is: 1020
*/
var u = 10;
var v = 20;
document.getElementById("demo").innerHTML = "The result is: " + u + v;
//Result//
/*
The result is: 1020
*/
let w = 10;
let x = 20;
let y = "30";
let result = w + x + z;
document.getElementById("demo").innerHTML = result;
//Result//
3030

//Numeric Strings//
let z = "100";
let aa = "10";
let ab = z / aa;
document.getElementById("demo").innerHTML = ab;
//Result//
10
let ac = "100";
let ad = "10";
let ae = ac * ad;
document.getElementById("demo").innerHTML = ae;
//Result//
1000
let af = "100";
let ag = "10";
let ah = af - ag;
document.getElemetnById("demo").innerHTML = ah;
//Result//
90
let ai = "100";
let aj = "10";
let ak = ai + aj;
document.getElementById("demo").innerHTML = ak;
//Result//
10010

//NaN - Not a Number//
document.getElementById("demo").innerHTML = 100 / "Apple";
//Result//
NaN
document.getElementById("demo").innerHTML = 100 / "10";
//Result//
10
let al = 100 / "Apple";
document.getElementById("demo").innerHTML = isNaN(al);
//Result//
/*
true
*/
let am = NaN;
let an = 5;
document.getElementById("demo").innerHTML = am + an;
//Result//
NaN
let ao = NaN;
let ap = "5";
document.getElementById("demo").innerHTML = ao + ap;
//Result//
NaN5
let aq = NaN;
document.getElementById("demo").innerHTML = typeof aq;
//Reuslt//
number

//Infinity//
let myNumber = 2;
let txt = " ";
while (myNumber != Infinity) {
    myNumber = myNumber * myNumber;
    txt = txt + myNumber + "<br>";
}
document.getElementById("demo").innerHTML = txt;
//Result//
/*
4
16
256
65536
4294967296
18446744073709552000
3.402823669209385e+38
1.157920892373162e+77
1.3407807929942597e+154
Infinity
*/
let ar = 2/0;
let as = -2/0;
document.getElementById("demo").innerHTML = ar + "<br>" + as;
//Result//
/*
Infinity
-Infinity
*/
document.getElementById("demo").innerHTML = typeof Infinity;
//Result//
/*
number
*/

//Hexadecimal//
let at = 0xFF;
document.getElementById("demo").innerHTML = "0xFF = " + at;
//Result//
0xFF = 255
let myNumber1 = 32;
document.getElementById("demo").innerHTML =
"Decimal 32 = " + "<br><br>" + 
"Hexatrigesimal (base 36): " + myNumber1.toString(36) + "<br>" +
"Duotrigesimal (base 32): " + myNumber1.toString(32) + "<br>" +
"Hexadecimal (base 16): " + myNumber1.toString(16) + "<br>" +
"Duodecimal (base 12): " + myNumber1.toString(12) + "<br>" +
"Decimal (base 10): " + myNumber1.toString(10) + "<br>" +
"Octal (base 8): " + myNumber1.toString(8) + "<br>" +
"Binary (base 2): " + myNumber1.toString(2);
//Result//
/*
Decimal 32 =
Hexatrigesimal (base 36): w
Duotrigesimal (base 32): 10
Hexadecimal (base 16): 20
Duodecimal (base 12): 28
Decimal (base 10): 32
Octal (base 8): 40
Binary (base 2): 100000
*/

//JavaScript Numbers as Objects//
let au = 123;
let av = new Number(123);
document.getElementById("demo").innerHTML = typeof au + "<br>" + typeof av;
//Result//
/*
number
object
*/
//using the == operator//
let aw = 500;
let ax = new Number(500);
document.getElementById("demo").innerHTML = (aw == ax);
//Result//
/*
true
*/
//using the === operator//
let ay = 500;
let az = new Number(500);
document.getElementById("demo").innerHTML = (ay === az);
//Result//
/*
false
*/

//JavaScript Number Methods//
//The toString() Method//
let ba = 123;
document.getElementById("demo").innerHTML = x.toString() + "<br>" + (123).toString() + "<br>" + (100 + 23).toString();
//Result//
123
123
123
let bb = 123;
let text = x.toString(2);
document.getElementById("demo").innerHTMl = text;
//Result//
1111011

//The toExponential() Method
let bc = 9.656;
document.getElementById("demo").innerHTML = 
x.toExponential() + "<br>" +
x.toExponential(2) + "<br>" +
x.toExponential(4) + "<br>" +
x.toExponential(6);
//Result//
9.656e+0
9.66e+0
9.6560e+0
9.656000e+0

//The toFixed() Method//
let bd = 9.656;
document.getElementById("demo").innerHTML = 
x.toFixed(0) + "<br>" +
x.toFixed(2) + "<br>" +
x.toFixed(4) + "<br>" +
x.toFixed(6);
//Result//
10
9.66
9.6560
9.656000

//Thr toPrecison() Method//
let be = 9.656;
document.getElementById("demo").innerHTML = 
x.toPrecision() + "<br>" +
x.toPrecision(2) + "<br>" +
x.toPrecision(4) + "<br>" +
c.toPrecision(6);
//Result//
9.656
9.7
9.656
9.65600

//The valueOf() Method//
let bf = 123;
document.getElementById("demo").innerHTML = 
x.valueOf() + "<br>" +
(123).valueOf() + "<br>" +
(100 + 23).valueOf();
//Result//
123
123
123

//The Number() Method//
document.getElementById("demo").innerHTML = 
  Number(true) + "<br>" +
  Number(false) + "<br>" +
  Number("10") + "<br>" + 
  Number("  10") + "<br>" +
  Number("10  ") + "<br>" +
  Number(" 10  ") + "<br>" +
  Number("10.33") + "<br>" + 
  Number("10,33") + "<br>" +
  Number("10 33") + "<br>" +
  Number("John");
//Result//
1
0
10
10
10
10
10.33
NaN
NaN
NaN

//The Number() Method Used on Dates//
let bg = new Date("2027-01-01");
document.getElementById("demo").innerHTML = Number(bg);
//Result//
1798761600000

//The parseInt() Method//
document.getElementById("demo").innerHTML = 
  parseInt("-10") + "<br>" +
  parseInt("-10.33") + "<br>" +
  parseInt("10") + "<br>" +
  parseInt("10.33") + "<br>" +
  parseInt("10 6") + "<br>" +  
  parseInt("10 years") + "<br>" +  
  parseInt("years 10");  
//Result//
-10
-10
10
10
10
10
NaN

//The parseFloat() Method//
document.getElementById("demo").innerHTML = 
  parseFloat("10") + "<br>" +
  parseFloat("10.33") + "<br>" +
  parseFloat("10 6") + "<br>" +  
  parseFloat("10 years") + "<br>" +
  parseFloat("years 10");  
//Result//
10
10.33
10
10
NaN

//The Number.isInteger() Method//
document.getElementById("demo").innerHTML = 
Number.isInteger(10) + "<br>" + 
Number.isInteger(10.5);
//Result//
true
false

//The Number.isFinite() Method//
let result1 = Number.isFinite(123);
document.getElementById("demo").innerHTML = result1;
//Result//
true

//The Number.isNaN() Method//
let result2 = Number.isNaN(123);
document.getElementById("demo").innerHTML = result2;
//Result//
false

//The Number.isSafeInteger() Method//
document.getElementById("demo").innerHTML = 
Number.isSafeInteger(10) + "<br>" +
Number.isSafeInteger(12345678901234567890);
//Result//
true
false

//The Number.parseFloat() Method//
document.getElementById("demo").innerHTML = 
Number.parseFloat("10") + "<br>" +
Number.parseFloat("10.33") + "<br>" +
Number.parseFloat("10 20 30") + "<br>" +
Number.parseFloat("10 years") + "<br>" +
Number.parseFloat("years 10");
//Result//
10
10.33
10
10
NaN

//The Number.parseInt() Method//
document.getElementById("demo").innerHTML = 
  Number.parseInt("-10") + "<br>" +
  Number.parseInt("-10.33") + "<br>" +
  Number.parseInt("10") + "<br>" +
  Number.parseInt("10.33") + "<br>" +
  Number.parseInt("10 6") + "<br>" +  
  Number.parseInt("10 years") + "<br>" +  
  Number.parseInt("years 10"); 
//Result//
-10
-10
10
10
10
10
NaN

//JavaScript Number Properties//
//JavaScript EPSILON//
let bh = Number.EPSILON;
document.getElementById("demo").innerHTML = bh;
//Result//
2.220446049250313e-16

//JavaScript MAX_VALUE//
let bi = Number.MAX_VALUE;
document.getElementById("demo").innerHTML = bi;
//Result//
1.7976931348623157e+308
//value undefined//
let bj = 6;
document.getElementById("demo").innerHTML = x.MAX_VALUE;
///Result//
undefined

//JavaScript MIN_VALUE//
let bk = Number.MIN_VALUE;
document.getElementById("demo").innerHTML = bk;
//Rsult//
5e-324

//JavaScript MIN_SAFE_INTEGER//
let bl = Number.MIN_SAFE_INTEGER;
document.getElementById("demo").innerHTML = bk;
//Result//
-9007199254740991

//JavaScript MAX_SAFE_INTEGER//
let bm = Number.MAX_SAFE_INTEGER;
document.getElementById("demo").innerHTML = bm;
//Result//
9007199254740991

//JavaScript POSITIVE_INFINITY//
let bn = Number.POSITIVE_INFINITY;
document.getElementById("demo").innerHTML = bn;
//Result//
Infinity
//returned on overflow//
let bo = 1 / 0;
document.getElementById("demo").innerHTML = bo;
//Result//
Infinity

//JavaScript NEGATIVE_INFINITY//
let bp = Number.NEGATIVE_INFINITY;
document.getElementById("demo").innerHTML = bp;
//Result//
-Infinity
//returned on overflow//
let bq = -1 / 0;
document.getElementById("demo").innerHTML = bq;
//Result//
-Infinity

//JavaScript NaN - Not a Number//
document.getElementById("demo").innerHTML = Number.NaN;
//Result//
NaN
//arithmetic with a non-numeric string//
documentu.getElementById("demo").innerHTML = 100 / "Apple";
//Result//
NaN

//JavaScript Number Reference//
/*
Name---------------Description
constructor       	Returns the function that created JavaScript's Number prototype
EPSILON	            Returns the difference between 1 and the smallest number greater than 1
isFinite()	        Checks whether a value is a finite number
isInteger()	        Checks whether a value is an integer
isNaN()	            Checks whether a value is Number.NaN
isSafeInteger()	    Checks whether a value is a safe integer
MAX_SAFE_INTEGER  	Returns the maximum safe integer in JavaScript.
MIN_SAFE_INTEGER	  Returns the minimum safe integer in JavaScript
MAX_VALUE	          Returns the largest number possible in JavaScript
MIN_VALUE         	Returns the smallest number possible in JavaScript
NaN	                Represents a "Not-a-Number" value
NEGATIVE_INFINITY	  Represents negative infinity (returned on overflow)
POSITIVE_INFINITY	  Represents infinity (returned on overflow)
parseFloat()	      Parses a string an returns a number
parseInt()	        Parses a string an returns a whole number
prototype	          Allows you to add properties and methods to an object
toExponential(x)	  Converts a number into an exponential notation
toFixed(x)	        Formats a number with x numbers of digits after the decimal point
toLocaleString()	  Converts a number into a string, based on the locale settings
toPrecision(x)	    Formats a number to x length
toString()	        Converts a number to a string
valueOf()	          Returns the primitive value of a number
*/

//JavaScript Bitwise Operations//
