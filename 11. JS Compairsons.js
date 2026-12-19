//JavaScript Comparison//
//JavaScript String Comparison//
let text1 = "A";
let text2 = "B"
let result = text1 < text2; 
document.getElementById("demo").innerHTML = result;
//Result//
/*
true
*/
let text3 = "20";
let text4 = "10";
let result1 = text3 < text4;
document.getElementById("demo").innerHTML = result;
//Result//
/*
true
*/

//Comparing Different Types//
function myFunction() {
    let voteable;
    let age = 
    Number(document.getElementById("age").value);
    if (isNaN(age)) {
        voteable =(age < 18) ? "Too young" : "Old enough";
    }
    documnet,getElementById("demo").innerHTML = voteable + "to vote";
}
//Result//
/*
Need html to coperate
*/
