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
/*
Operator-------Name-----------------Description
&	             AND	                Sets each bit to 1 if both bits are 1
|	              OR	                 Sets each bit to 1 if one of two bits is 1
^           	XOR	                   Sets each bit to 1 if only one of two bits is 1
~	            NOT	                    Inverts all the bits
<<	    Zero fill left shift	        Shifts left by pushing zeros in from the right and let the leftmost bits fall off
>>	   Signed right shift	            Shifts right by pushing copies of the leftmost bit in from the left, and let the rightmost bits fall off
>>>	  Zero fill right shift	          Shifts right by pushing zeros in from the left, and let the rightmost bits fall off
*/
//Examples//
/*
Operation-------Result------Same as--------Result
5 & 1         	1	        0101 & 0001	      0001
5 | 1	          5	        0101 | 0001	      0101
~ 5	            10	         ~0101	       1010
5 << 1	        10	      0101 << 1     	 1010
5 ^ 1	          4	        0101 ^ 0001	     0100
5 >> 1	        2       	0101 >> 1	       0010
5 >>> 1	        2       	0101 >>> 1	     0010
*/
//JavaScript Bitwise AND//
//One bit example://
/*
Operation---Result
0 & 0	      0
0 & 1     	0
1 & 0	      0
1 & 1     	1
*/
//4 bits example://
/*
Operation-------Result
1111 & 0000	    0000
1111 & 0001   	0001
1111 & 0010   	0010
1111 & 0100   	0100
*/

//JavaScript Bitwise OR//
//One bit example://
/*
Operation-----Result
0 | 0	        0
0 | 1	        1 
1 | 0	        1
1 | 1       	1
*/
//4 bits example://
/*
Operation---------Result
1111 | 0000	      1111
1111 | 0001	      1111
1111 | 0010     	1111
1111 | 0100	      1111
*/

//JavaScript Bitwise XOR//
//One bit example://
/*
Operation---Result
0 ^ 0	      0
0 ^ 1     	1 
1 ^ 0	      1
1 ^ 1	      0 
*/
//4 bits example://
/*
Operation-------Result
1111 ^ 0000	    1111
1111 ^ 0001	    1110
1111 ^ 0010	    1101
1111 ^ 0100	    1011
*/

//JavaScript Bitwise AND (&)//
/*
Decimal-----Binary
5	          00000000000000000000000000000101
1	          00000000000000000000000000000001
5 & 1	      00000000000000000000000000000001 (1)
*/
let br = 5 & 1;
document.getElementById("demo").innerHTML = "5 AND 1 is " + br;
//Result//
/*
5 AND 1 is 1
*/

//JavaScript Bitwise OR (|)//
/*
Decimal-----Binary
5	          00000000000000000000000000000101
1	          00000000000000000000000000000001
5 | 1	      00000000000000000000000000000101 (5)
*/
let bs = 5 | 1;
document.getElementById("demo").innerHTML = "5 OR 1 is " + bs;
//Result//
/*
5 OR 1 is 5
*/

//JavaScript Bitwise XOR (^)//
/*
Decimal---Binary
5	        00000000000000000000000000000101
1	        00000000000000000000000000000001
5 ^ 1	    00000000000000000000000000000100 (4)
*/
let bt = 5 ^ 1;
document.getElementById("demo").innerHTML = "5 XOR 1 is " + bt;
//Result//
/*
5 XOR 1 is 4
*/

//JavaScript Bitwise NOT (~)//
/*
Decimal----Binary
5	        00000000000000000000000000000101
~5	      11111111111111111111111111111010 (-6)
*/
let bu = ~ 5;
document.getElementById("demo").innerHTML = "NOT 5 is " + bu;
//Result//
/*
NOT 5 is -6
*/

//JavaScript (Zero Fill) Bitwise Left Shift (<<)//
/*

Decimal---Binary
5	        00000000000000000000000000000101
5 << 1	  00000000000000000000000000001010 (10)
*/
document.getElementById("demo").innerHTML = 5 << 1;
//Result//
10

//JavaScript (Sign Preserving) Bitwise Right Shift (>>)//
/*
Decimal-----Binary
-5	        11111111111111111111111111111011
-5 >> 1	    11111111111111111111111111111101 (-3)
*/
let bv = -5 >> 1;
document.getElementById("demo").innerHTML = "-5 signed shift right 1 is " + bv;
//Resutl//
/*
-5 signed shift right 1 is -3
*/

//JavaScript (Zero Fill) Right Shift (>>>)//
/*

Decimal-----Binary
5	          00000000000000000000000000000101
5 >>> 1	    00000000000000000000000000000010 (2)
*/
let bw = 5 >>> 1;
document.getElementById("demo").innerHTML = "5 shifted right is " + bw;
//Result//
/*
5 shifted right is 2
*/

//Shift Assignment Operators//
/*
Operator----Example-----Same As
<<=	        x <<= y	    x = x << y
>>=	        x >>= y	    x = x >> y
>>>=	      x >>>= y	  x = x >>> y
*/

//The <<= Operator//
let bx = -100;
bx <<= 5;
document.getElementById("demo").innerHTML = "Value of bx is: " + bx;
//Result//
/*
Value of bx is: -3200
*/

//The >>= Operator//
let by = -100;
by >>= 5;
document.getElementById("demo").innerHTML = "Value of by is: " + by;
//Result//
/*
Value of x is: -4
*/

//The >>>= Operator//
let bz = -100;
bz >>>= 5;
document.getElementById("demo").innerHTML = "Value of x is: " + bz;
//Result//
/*
Value of bz is: 134217724
*/

//Bitwise Assignment Operators//
/*
Operator-----Example----Same As
&=	        x &= y	    x = x & y
^=	        x ^= y	    x = x ^ y
|=	        x |= y    	x = x | y
*/

//The &= Operator//
let ca = 100;
ca &= 5;
document.getElementById("demo").innerHTML = "Value of ca is: " + ca;
//Result//
/*
Value of ca is: 4
*/

//The |= Operator//
let cb = 100;
cb |= 5;
document.getElementById("demo").innerHTML = "Value of cb is: " + cb;
//Result//
/*
Value of cb is: 101
*/

//The ^= Operator//
let cd = 100;
cd ^= 5;
document.getElementById("demo").innerHTML = "Value of cd is: " + cd;
//Result//
/*
Value of cd is: 97
*/

//Binary Numbers//
/*
Binary Representation---------------Decimal value
00000000000000000000000000000001	  1
00000000000000000000000000000010	  2
00000000000000000000000000000100	  4
00000000000000000000000000001000	  8
00000000000000000000000000010000	  16
00000000000000000000000000100000	  32
00000000000000000000000001000000	  64
*/
//the binary pattern//
/*
Binary Representation--------------Decimal value
00000000000000000000000000000101	  5 (4 + 1)
00000000000000000000000000001101	  13 (8 + 4 + 1)
00000000000000000000000000101101	  45 (32 + 8 + 4 + 1)
*/
// the bitwise NOT of the number plus 1//
/*
Binary Representation---------------Decimal value
00000000000000000000000000000101	  5
11111111111111111111111111111011	  -5
00000000000000000000000000000110	  6
11111111111111111111111111111010	  -6
00000000000000000000000000101000	  40
11111111111111111111111111011000	  -40
*/

//Converting Decimal to Binary//
document.getElementById("demo").innerHTML = dec2bin(-5);
function dec2bin(dec) {return (dec >>> 0).toString(2);}
//Result//
11111111111111111111111111111011

//Coverting Binary to Decimal//
document.getElementById("demo").innerHTML = bin2dec(100);
function bin2dec(bin) {return parseInt(bin,2).toString(10);}
//Result//
5

//JavaScript BigInt//
//JavaScript Accuracy//
let ce = 999999999999999; // 15 digits
let cf = 9999999999999999; // 16 digits
document.getElementById("demo").innerHTML = "Accurate: " + ce + "<br>Inaccurate: " + cf;
//Result//
Accurate: 999999999999999
Inaccurate: 10000000000000000

//Numbers are 64-bits Floating Point//
let cg = Number.MAX_SAFE_INTEGER;
let ch = Number.MIN_SAFE_INTEGER;
document.getElementById("demo").innerHTML = cg + "<br" +ch;
//Result//
9007199254740991
-9007199254740991
//Integers bigger than Number.MAX_SAFE_INTEGER will lose precision//
let ci = 9007199254740991;
let cj = x + 10;
document.getElementById("demo").innerHTML = ci + "<br>" + cj;
//Result//
9007199254740991
9007199254741000
//Integers less than Number.MIN_SAFE_INTEGER will lose precision//
let ck = -9007199254740991;
let cl = ck - 10;
document.getElementById("demo").innerHTML = ck + "<br>" + cl;
//Result//
-9007199254740991
-9007199254741000

//How to Create a BigInt//
let cm = 9999999999999999n;
let cn = BigInt("9999999999999999");
document.getElementById("demo").innerHTML = cm + "<br>" + cn;
//Result//
9999999999999999
9999999999999999
//up to 15 digits//
let co = BigInt(9999999999999999);
document.getElementById("demo").innerHTML = "Inaccurate:" + co;
//Result//
Inaccurate: 10000000000000000

//BigInt is a JavaScript Datatype//
let cp = BigInt("9999999999999999");
let type = typeof cp;
document.getElementById("demo").innerHTML = type;
//Result//
bigint

//Arithmetic Operators//
let cq = 9007199254740995n;
let cr = 9007199254740995n;
let cs = cq * cr;
document.getElementById("demo").innerHTML = cs;
//Result//
81129638414606735738984533590025

//Mixing BigInt and Numbers//
let ct = 10n;
let cu = 5;
let cv = Number(ct) + cu;
document.getElementById("demo").innerHTML = "Sum of ct and cu is: " + cv;
//Result//
/*
Sum of ct and cu is: 15
*/

//BigInt / Number Conversions//
let largeNumber = BigInt("12345678901234567890");
let num = Number(largeNumber);
document.getElementById("demo").innerHTML = num;
//Result//
12345678901234567000

//BigInt Decimals//
let cw = 5n;
let cy = Number(cw) / 2;
document.getElementById("demo").innerHTML = cy;
//Result//
2.5

//Comparison Operators//
let cz = (10n > 5n);
let da = (10n === 10);
let db = (10n == 10);
document.getElementById("demo").innerHTML = cz + "," + da + "," + db;
//Result//
true,false,true

//Bitwise Operators//
let dc = 5n ; // 0101
let dd = 3n; // 0011
let de = (dc & dd); // 1n (0001)
let df = (dc | dd);  // 7n (0111)
let dg = (dc ^ dd);  // 6n (0110)
let dh = (~dc);   // -6n
document.getElementById("demo").innerHTML = de + "," + df + "," + dg + "," + dh;
//Result//
1,7,6,-6

//Bitwise Shift Operators//
let big = 10n; // (1010n)
let di = (big << 2n);  // 40n (101000)
let dj = (big >> 1n);  // 5n  (0101)
document.getElementById("demo").innerHTML = di + "<br>" + dj;
//Result//
40
5

//BigInt Hex, Octal and Binary//
let num1 = 256n;
let oct = 0o400n;
let hex = 0x100n;
let bin = 0b100000000n;
document.getElementById("demo").innerHTML = num1 + "<br>" + oct + "<br>" + hex + "<br>" + bin; 
//Result//
256
256
256
256
let hex1 = 0x20000000000003n;
let oct1 = 0o400000000000000003n;
let bin1 = 0b100000000000000000000000000000000000000000000000000011n;
document.getElementById("demo").innerHTML = hex1 + "<br>" + oct1 + "<br>" + bin1; 
//Result//
9007199254740995
9007199254740995
9007199254740995

//Precision Curiosity//
// is true !!!//
let dk = 9007199254740992 === 9007199254740993;
document.getElementById("demo").innerHTML = dk;
//Result//
true
// is false !!!//
let dl = 9007199254740992n === 9007199254740993n;
document.getElementById("demo").innerHTML = dl;
//Result//
false