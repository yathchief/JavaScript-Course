//JavaScript Const//
//Cannot be Reassigned//
/*
const PI = 3.141592653589793;
PI = 3.14; // This will give an error
PI = PI + 10; // This will also give an error
*/
//Must be Assigned//
const PI = 3.14159265359;

//Constant Arrays//
const cars = ["Toyota", "Ford", "BMW"];
cars[0] = "Toyota"; // Can change an element:
cars.push("Audi"); // Can add an element:

//Constant Objects//
const bike = {type: "Fiat", model:"001", color:"White"};
cars.color = "red"; //Can change a property
cars.owner = "Adam"; //Can add a property

//Block Scope//
const a = 10;
{
    const a = 20;
}

//Redeclaring//
var b = 10;
var b = 20;
b = 30;

//Redeclaring in another scope, anthor block//
const c = 10;
{
    const c = 20;
}
{
    const c = 30;
}

//Hoisting//
carName = "Toyota";
var carName;
