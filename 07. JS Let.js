//JavaScript Let//
//Block Scope//
{
    let a = 10;
}

//Function Scope//
function myfunction() {
    var b = 10;
    let c = 20;
    const d = 30;
}

//Global Scope//
{
    var e = 10;
}

//Cannot be Redeclared//
/*
let f = "Adam";
let f = 0;
*/
//Var can Redeclared//
var f = "Adam";
var f = 0;

//Redeclaring Variables//
var g = 10;
{
    var g = 20;
}
//Redeclaring Variables using Let//
let h = 10;
{
    let h =20;
}

//Redeclaring//
var i = 10;
var i = 30;

//Let Hoisting//
carName = "Toyota";
var carName;
