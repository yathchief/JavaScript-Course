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

