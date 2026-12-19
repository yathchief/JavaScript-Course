//JavaScript Arithmetic Operators//
/*
Operator----Description
+	        Addition
-       	Subtraction
*       	Multiplication
**      	Exponentiation (ES2016)
/       	Division
%       	Modulus (Remainder)
++      	Increment
--      	Decrement
*/
//JavaScript Operators//
//JavaScript Addition//
let a = 10;
let b = 20;
let c = a + b;

//JavaScript Multiplication//
let d = 10;
let e = 20;
let f = d * e;

//JavaScript Arithmetic Operators//
let g = 10;
let h = (100 + 50) *g;

//JavaScript String Addition//
let text1 = "Adam";
let text2 = "Dam"
let text3 = text1 + " " + text2;

//The += assignment operator//
let text4 = "What a very";
text4 += "nice day";
//Result//
/*
What a very nice day
*/

//Adding Strings and Numbers//
let i = 10 + 10;
let j = "10" + 20;
let k = "Hello" + 10;
//Result//
20
1020
Hello10

//JavaScript Assignment Operators//
let l = 10;
l += 20;
//Result//
30

//JavaScript Greater than//
let m = 10;
let result = m > 20;
//Result//
false

//JavaScript Less than//
let text5 = "A";
let text6 = "B";
let result1 = text5 < text6;
//Result//
True


//JavaScript Arithmetic//
//Arithmetic Operations//
let n = 100 + 50;
//Result//
150
//variables//
let o = 100;
let p = 100;
let r = o + p;
//Result//
200
//expressions//
let s = 10;
let t = (100 + 50) * s;
//Result//
160

//Adding//
let u = 10;
let v = 20;
let w = u + y;
document.getElementById("demo").innerHTML = w;
//Result//
30

//Subtracting//
let y = 1;
let z = 1;
let aa = y - z;
document.getElementById("demo").innerHTML = aa;
//Result//
2

//Multiplying//
let ab = 20;
let ac = 20;
let ad = ab + ac;
document.getElementById("demo").innerHTML = ad;
//Result//
400

//Dividing//
let ae = 10;
let af = 10;
let ag = ae / af;
document.getElementById("demo").innerHTML = ag;
//Result//
1

//Remainder//
let ah = 100;
let ai = 900;
let aj = ah % ai;
document.getElementById("demo").innerHTML = aj;
//Result//
100

//Incrementing//
let ak = 10;
ak++;
let al = ak;
document.getElementById("demo").innerHTML = al;
//Result//
11

//Decrementing//
let am = 10;
am--;
let an = am;
document.getElementById("demo").innerHTML = an;
//Result//
9

//Exponentiation//
let ao = 10;
document.getElementById("demo").innerHTML = ao ** 2;
//Result//
100
//Math.pow//
let ap = 10;
document.getElementById("demo").innerHTML = Math.pow(ap,2);
//Reuslt//
100

//Operator Precedence//
document.getElementById("demo").innerHTML = 100 + 50 * 3;
//Result//
250
//(as in school mathematics)//
document.getElementById("demo").innerHTML = (100 + 50) * 3;
//Result//
450
document.getElementById("demo").innerHTML = 100 + 50 - 3;
//Result//
147
document.getElementById("demo").innerHTML = 100 / 50 * 3;
//Result//
6

//JavaScript Assignment//
//The = Operator//
let aq = 10;
document.getElementById("demo").innerHTML = "Value of aq is: " + aq;
//Result//
/*
Value of aq is: 10
*/
let ar = 50;
let as = 10 + ar;
document.getElementById("demo").innerHTML = as;
//Result//
60

//The += Operator//
let at = 10;
at +=  10;
document.getElementById('demo').innerHTML = at;
//Result//
20

//The -= Operator//
let au = 30;
au -= 10;
document.getElementById("demo").innerHTML = "Value of au is: " + au;
//Result//
20

//The *= Operator//
let av = 10;
av *= 10;
document.getElementById("demo").innerHTML = av;
//Result//
100

//The **= Operator//
let aw = 10;
aw **= 10;
document.getElementById("demo").innerHTML = aw;
//Result//
10000000000

//The /= Operator//
let ax = 10;
ax /= 10;
document.getElementById("demo").innerHTML = ax;
//Result//
1

//The %= Operator//
let ay = 10;
ay %= 100;
document.getElementById("demo").innerHTMl = ay;
//Result//
10

//String Assignment//
//The = Operator//
let az = "Hello";
document.getElementById("demo").innerHTML = az;
//Result//
/*
Hello
*/

//The += Operator//
let ba = "Hello"; text += " World";
document.getElementById("demo").innerHTML = ba;
//Reuslt//
/*
Hello World
*/

//The &&= Operator//
let bb = true;
let bc = bb &&= 10;
document.getElementById("demo").innerHTML = "Value of bc ic: " + bc;
//Result//
/*
Value of bc is: 10
*/
let bd = false;
let be = be &&= 10;
document.getElementById("demo").innerHTML = "Value of be is: " + be;
//Result//
/*
false
*/
let bf = 1;
let bg = bg &&= 10;
document.getElementById("demo").innerHTML = "Value of bg is: " + bg;
//Result//
/*
Value of bg is: 10
*/
let bh = undefined;
let bi = bi &&= 10;
document.getElementById("demo").innerHTML = "Value of bi is: " + bi;
//Result//
/*
Value of bi is: undefined
*/
let bj = null;
let bk = bk &&= 10;
document.getElementById("demo").innerHTML = "Value of bk is: " + bk;
//Result//
/*
Value of bi is: null
*/

//The ||= Operator//
let bl = true;
let bm = bl ||= 10;
document.getElementById("demo").innerHTML = "Value of bm is: " + bm;
//Result//
/*
Value of bm is: true
*/
let bn = null;
let bo = bn ||= 10;
document.getElementById("demo").innerHTML = "Value of bo is: " + bo;
//Result//
/*
Value of bo is: 10
*/
let bp = undefined;
let bq = bp ||= 10;
document.getElementById("demo").innerHTML = "Value of bq is: " + bq;
//Result//
/*
Value of bq is: 10
*/

//The ??= Operator//
let br;
br ??= 10;
document.getElementById("demo").innerHTML = "br is: " + br;
//Result//
/*
br is: 10
*/
let bs = 0;
bs ??= 10;
document.getElementById("demo").innerHTML = "bs is: " + bs;
//Result//
/*
bs is: 0
*/
let bt = null;
bt ??= 10;
document.getElementById("demo").innerHTML = "bt is: " + bt;
//Result//
/*
bt is: 10
*/
let bu = undefined;
bu ??= 10;
document.getElementById("demo").innerHTML = "bu is: " + bu;
//Result//
/*
x is: 10
*/
let bv = 10;
let bw = 20
bw ??= 10;
document.getElementById("demo").innerHTML = "bw is: " + bw;
//Result//
/*
bw is: 10
*/

//The Spread (...) Operator//
let text = "12345";
let min = Math.min(...text);
let max = Math.max(...text);
document.getElementById("demo").innerHTML = "Minimum is: " + min + "<br>Maximum is: " + max;
//Result//
/*
Minimum is: 1
Maximum is: 5
*/
