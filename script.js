function calcular(){

let a = Math.floor(Math.random()*10)+1;
let b = Math.floor(Math.random()*10);
let c = Math.floor(Math.random()*10);

let delta = (b*b) - (4*a*c);

let x1 = (-b + Math.sqrt(delta)) / (2*a);
let x2 = (-b - Math.sqrt(delta)) / (2*a);

document.getElementById("res").innerHTML =
"A: " + a + "<br>" +
"B: " + b + "<br>" +
"C: " + c + "<br><br>" +
"Delta: " + delta + "<br>" +
"x1: " + x1.toFixed(2) + "<br>" +
"x2: " + x2.toFixed(2);

}