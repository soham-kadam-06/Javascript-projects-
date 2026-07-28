const decreasebtn = document.getElementById("decreasebtn")
const resetbtn = document.getElementById("resetbtn")
const increasebtn =  document.getElementById("increasebtn")
const CountLabel= document.getElementById("CountLabel")
let count =0;


increasebtn.onclick = function(){
    count++;
    CountLabel.textContent = count;

}

decreasebtn.onclick = function(){
    count--;
    CountLabel.textContent = count;
}
resetbtn.onclick = function(){
    count = 0;
    CountLabel.textContent = count ;
}