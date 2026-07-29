let genratebtn = document.getElementById("myButton")
let label =document.getElementById("mylable")


genratebtn.onclick = function(){
let randomnumber = Math.floor(Math.random()*100)+1
label.textContent = randomnumber
}