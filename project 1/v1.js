
const  PI = 3.14159
let radius ;
let circumference ;

radius = window.prompt('Enter the radius of a circle ');
radius = Number(radius);

circumference = 2 * PI * radius ;

console.log(circumference)

document.getElementById("calculate Area").onclick=function(){
   radius =  document.getElementById("radius").value
   radius = Number(radius);
   circumference = 2 * PI * radius ;
   document.getElementById("result").textconet = circumference + "cm"

}