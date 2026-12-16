//JavaScript Where To//
//The <script> Tag>
<script>
    document.getElementById("Demo").innerHTML = "My frist JavaScript";
</script>

//JavaScript in <head>//
/*
<!DOCTYPE html>
<html>
<script>
function myFunction() {
document.getElementById("Demo").innerHTML = "Paragraph changed"
}
</script>
</head>
<body>
<h2> Demo JavaScript in Head </h2>
<p id= "demo"> A Paragraph </p>
<button type="button" onclick="myFunction()"> Try it <button>
</body>
</html> 
*/

//JavaScript in <body>
/*
<!DOCTYPE html>
<html>
<body>
<h2> Demo JavaScript in Body </h2>
<p id="demo"> A Paragraph</p>
<button type="button" onclick="myFunction()"> Try it</button>
<script>
function myFunction() {
document.getElementById("demo")innerHTML = "Paragrph changed";
}
</script>
</body>
</html>
*/

//External JavaScript//
function myFunction() {
    document.getElementById("Demo").innerHTML = "Paragraph changed";
}

<body>
//Scrpit Tag//
<script src="myScript.js"></script>

//External JavaScript Advantages//
<script src="myScript1.js"></script>
<script src="myscript2.js"></script>

//External References//
<script src="https://test.com/js/myScript.js"></script>

//Use a file path to link to myScript.js//
<script src="/js/myScript.js"></script>

//Use no pathto link to myScript//
<script src="myScript.js"></script>
</body>
