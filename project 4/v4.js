const resultElement = document.getElementById("result");
const mybutton = document.getElementById("myButton");
const text = document.getElementById("myInput");
let age ;

mybutton.onclick = function(){

    age= myInput.value;
    age = Number(age);

 if (age >= 100){
    resultElement.textContent='you are old enough to enter this site ';
}
else if(age >= 18){
    resultElement.textContent ='you are old enough to enter this site';

}
else if(age== 0){
    resultElement.textContent = 'you cant enter . you are just born';
}

else if(age<0){
    resultElement.textContent='age cannot be below 0 ';
}

    
else{
    resultElement.textContent = 'you are under age';
}
}


// let isStudent = true ;
// if(isStudent){
//     console.log("you are a student ")
// }
// else{
//     console.log("you are not a student")
// }


// let age = 0
// let haslisence = false
// if(age>16){
//     console.log("you are old enough to drive")
//     if(haslisence){
//         console.log("you have your lisence")
//     }
// else if (age <0){
//     console.log("your age cannot be 0")
// }
// else{
//     console.log("you dont have your lisence yet")
// }
// }
// else{
//     console.log("you have to be 16+ to get your lisences")
// }